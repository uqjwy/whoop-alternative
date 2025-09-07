/*
 * ICM-42688-P IMU Driver Implementation
 * 
 * TDK InvenSense ICM-42688-P 6-DOF Motion Tracking Device
 * High-performance implementation optimized for upper arm wearable applications
 * Replaces BMA400 with enhanced gyroscope and advanced motion detection
 */

#include "icm42688p_driver.h"
#include <zephyr/logging/log.h>
#include <zephyr/sys/byteorder.h>
#include <zephyr/kernel.h>

LOG_MODULE_REGISTER(icm42688p, LOG_LEVEL_INF);

/* Default configuration optimized for upper arm placement */
static const icm42688p_config_t icm42688p_default_config = {
    .accel_fs = ICM42688P_ACCEL_FS_4G,      /* 4G range for arm movements */
    .accel_odr = ICM42688P_ACCEL_ODR_50HZ,  /* 50Hz for power efficiency */
    .gyro_fs = ICM42688P_GYRO_FS_500DPS,    /* 500 DPS for arm rotations */
    .gyro_odr = ICM42688P_GYRO_ODR_50HZ,    /* 50Hz matching accelerometer */
    .fifo_mode = ICM42688P_FIFO_MODE_STREAM, /* Streaming for continuous data */
    .temp_enabled = true,                    /* Temperature monitoring */
    .low_noise_mode = true                   /* Low noise for better accuracy */
};

/* Static functions */
static int icm42688p_write_reg(const struct device *dev, uint8_t reg, uint8_t value);
static int icm42688p_read_reg(const struct device *dev, uint8_t reg, uint8_t *value);
static int icm42688p_read_regs(const struct device *dev, uint8_t reg, uint8_t *data, size_t len);
static int icm42688p_verify_chip_id(const struct device *dev);
static void icm42688p_calculate_scales(icm42688p_data_t *drv_data);

int icm42688p_init(const struct device *dev)
{
    icm42688p_data_t *drv_data = dev->data;
    uint8_t chip_id;
    int ret;

    LOG_INF("Initializing ICM-42688-P IMU sensor");

    /* Get I2C device */
    drv_data->i2c_dev = DEVICE_DT_GET(DT_NODELABEL(i2c0));
    if (!device_is_ready(drv_data->i2c_dev)) {
        LOG_ERR("I2C device not ready");
        return -ENODEV;
    }

    drv_data->i2c_addr = ICM42688P_I2C_ADDR;

    /* Verify chip ID */
    ret = icm42688p_verify_chip_id(dev);
    if (ret < 0) {
        LOG_ERR("Failed to verify chip ID: %d", ret);
        return ret;
    }

    /* Reset device */
    ret = icm42688p_reset(dev);
    if (ret < 0) {
        LOG_ERR("Failed to reset device: %d", ret);
        return ret;
    }

    /* Wait for reset to complete */
    k_sleep(K_MSEC(100));

    /* Apply default configuration */
    ret = icm42688p_configure(dev, &icm42688p_default_config);
    if (ret < 0) {
        LOG_ERR("Failed to configure device: %d", ret);
        return ret;
    }

    /* Configure for upper arm optimization */
    ret = icm42688p_configure_upper_arm(dev);
    if (ret < 0) {
        LOG_ERR("Failed to configure upper arm optimization: %d", ret);
        return ret;
    }

    /* Calibrate gyroscope */
    ret = icm42688p_calibrate_gyro(dev, 100);
    if (ret < 0) {
        LOG_WRN("Gyroscope calibration failed: %d", ret);
        /* Continue initialization - calibration can be done later */
    }

    drv_data->initialized = true;
    LOG_INF("ICM-42688-P initialization completed successfully");

    return 0;
}

int icm42688p_configure(const struct device *dev, const icm42688p_config_t *config)
{
    icm42688p_data_t *drv_data = dev->data;
    uint8_t reg_val;
    int ret;

    LOG_INF("Configuring ICM-42688-P");

    /* Copy configuration */
    drv_data->config = *config;

    /* Configure accelerometer */
    reg_val = (config->accel_fs << 5) | config->accel_odr;
    ret = icm42688p_write_reg(dev, ICM42688P_REG_ACCEL_CONFIG0, reg_val);
    if (ret < 0) {
        LOG_ERR("Failed to configure accelerometer: %d", ret);
        return ret;
    }

    /* Configure gyroscope */
    reg_val = (config->gyro_fs << 5) | config->gyro_odr;
    ret = icm42688p_write_reg(dev, ICM42688P_REG_GYRO_CONFIG0, reg_val);
    if (ret < 0) {
        LOG_ERR("Failed to configure gyroscope: %d", ret);
        return ret;
    }

    /* Configure power management */
    reg_val = 0;
    if (!config->temp_enabled) {
        reg_val |= ICM42688P_PWR_MGMT0_TEMP_DIS_MASK;
    }
    
    /* Enable accelerometer and gyroscope in low noise mode */
    if (config->low_noise_mode) {
        reg_val |= (ICM42688P_ACCEL_MODE_LN << 0) | (ICM42688P_GYRO_MODE_LN << 2);
    } else {
        reg_val |= (ICM42688P_ACCEL_MODE_LP << 0) | (ICM42688P_GYRO_MODE_LN << 2);
    }

    ret = icm42688p_write_reg(dev, ICM42688P_REG_PWR_MGMT0, reg_val);
    if (ret < 0) {
        LOG_ERR("Failed to configure power management: %d", ret);
        return ret;
    }

    /* Configure FIFO */
    ret = icm42688p_write_reg(dev, ICM42688P_REG_FIFO_CONFIG, config->fifo_mode);
    if (ret < 0) {
        LOG_ERR("Failed to configure FIFO: %d", ret);
        return ret;
    }

    /* Enable FIFO for accelerometer and gyroscope */
    reg_val = 0x40 | 0x20; /* FIFO_ACCEL_EN | FIFO_GYRO_EN */
    ret = icm42688p_write_reg(dev, ICM42688P_REG_FIFO_CONFIG1, reg_val);
    if (ret < 0) {
        LOG_ERR("Failed to enable FIFO streams: %d", ret);
        return ret;
    }

    /* Calculate scaling factors */
    icm42688p_calculate_scales(drv_data);

    /* Wait for configuration to settle */
    k_sleep(K_MSEC(50));

    LOG_INF("ICM-42688-P configuration completed");
    return 0;
}

int icm42688p_read_accel(const struct device *dev, icm42688p_accel_data_t *data)
{
    icm42688p_data_t *drv_data = dev->data;
    uint8_t raw_data[6];
    int ret;

    ret = icm42688p_read_regs(dev, ICM42688P_REG_ACCEL_DATA_X1, raw_data, 6);
    if (ret < 0) {
        LOG_ERR("Failed to read accelerometer data: %d", ret);
        return ret;
    }

    /* Convert to 16-bit signed values (big-endian) */
    data->x = (int16_t)((raw_data[0] << 8) | raw_data[1]) - drv_data->accel_offset_x;
    data->y = (int16_t)((raw_data[2] << 8) | raw_data[3]) - drv_data->accel_offset_y;
    data->z = (int16_t)((raw_data[4] << 8) | raw_data[5]) - drv_data->accel_offset_z;

    return 0;
}

int icm42688p_read_gyro(const struct device *dev, icm42688p_gyro_data_t *data)
{
    icm42688p_data_t *drv_data = dev->data;
    uint8_t raw_data[6];
    int ret;

    ret = icm42688p_read_regs(dev, ICM42688P_REG_GYRO_DATA_X1, raw_data, 6);
    if (ret < 0) {
        LOG_ERR("Failed to read gyroscope data: %d", ret);
        return ret;
    }

    /* Convert to 16-bit signed values (big-endian) */
    data->x = (int16_t)((raw_data[0] << 8) | raw_data[1]) - drv_data->gyro_offset_x;
    data->y = (int16_t)((raw_data[2] << 8) | raw_data[3]) - drv_data->gyro_offset_y;
    data->z = (int16_t)((raw_data[4] << 8) | raw_data[5]) - drv_data->gyro_offset_z;

    return 0;
}

int icm42688p_read_temperature(const struct device *dev, float *temp_celsius)
{
    uint8_t raw_data[2];
    int16_t temp_raw;
    int ret;

    ret = icm42688p_read_regs(dev, ICM42688P_REG_TEMP_DATA1, raw_data, 2);
    if (ret < 0) {
        LOG_ERR("Failed to read temperature data: %d", ret);
        return ret;
    }

    /* Convert to 16-bit signed value (big-endian) */
    temp_raw = (int16_t)((raw_data[0] << 8) | raw_data[1]);

    /* Convert to Celsius: Temp(°C) = (TEMP_DATA / 132.48) + 25 */
    *temp_celsius = ((float)temp_raw / 132.48f) + 25.0f;

    return 0;
}

int icm42688p_read_fifo(const struct device *dev, uint8_t *buffer, 
                        size_t buffer_size, size_t *bytes_read)
{
    uint8_t fifo_count_raw[2];
    uint16_t fifo_count;
    size_t read_size;
    int ret;

    /* Read FIFO count */
    ret = icm42688p_read_regs(dev, ICM42688P_REG_FIFO_COUNTH, fifo_count_raw, 2);
    if (ret < 0) {
        LOG_ERR("Failed to read FIFO count: %d", ret);
        return ret;
    }

    fifo_count = (fifo_count_raw[0] << 8) | fifo_count_raw[1];
    
    /* Limit read size to buffer capacity */
    read_size = MIN(fifo_count, buffer_size);
    
    if (read_size == 0) {
        *bytes_read = 0;
        return 0;
    }

    /* Read FIFO data */
    ret = icm42688p_read_regs(dev, ICM42688P_REG_FIFO_DATA, buffer, read_size);
    if (ret < 0) {
        LOG_ERR("Failed to read FIFO data: %d", ret);
        return ret;
    }

    *bytes_read = read_size;
    return 0;
}

int icm42688p_set_power_mode(const struct device *dev, uint8_t accel_mode, uint8_t gyro_mode)
{
    uint8_t reg_val;
    int ret;

    ret = icm42688p_read_reg(dev, ICM42688P_REG_PWR_MGMT0, &reg_val);
    if (ret < 0) {
        return ret;
    }

    /* Clear existing mode bits */
    reg_val &= ~(ICM42688P_PWR_MGMT0_ACCEL_MODE_MASK | ICM42688P_PWR_MGMT0_GYRO_MODE_MASK);
    
    /* Set new mode bits */
    reg_val |= (accel_mode & 0x03) | ((gyro_mode & 0x03) << 2);

    ret = icm42688p_write_reg(dev, ICM42688P_REG_PWR_MGMT0, reg_val);
    if (ret < 0) {
        LOG_ERR("Failed to set power mode: %d", ret);
        return ret;
    }

    /* Wait for mode change to take effect */
    k_sleep(K_MSEC(50));

    LOG_INF("Power mode set: accel=%d, gyro=%d", accel_mode, gyro_mode);
    return 0;
}

int icm42688p_reset(const struct device *dev)
{
    int ret;

    LOG_INF("Resetting ICM-42688-P");

    /* Write reset bit to DEVICE_CONFIG register */
    ret = icm42688p_write_reg(dev, ICM42688P_REG_DEVICE_CONFIG, 0x01);
    if (ret < 0) {
        LOG_ERR("Failed to write reset command: %d", ret);
        return ret;
    }

    /* Wait for reset to complete */
    k_sleep(K_MSEC(100));

    return 0;
}

int icm42688p_calibrate_gyro(const struct device *dev, uint16_t samples)
{
    icm42688p_data_t *drv_data = dev->data;
    icm42688p_gyro_data_t gyro_data;
    int32_t sum_x = 0, sum_y = 0, sum_z = 0;
    int ret;

    LOG_INF("Calibrating gyroscope with %d samples", samples);

    /* Clear existing offsets */
    drv_data->gyro_offset_x = 0;
    drv_data->gyro_offset_y = 0;
    drv_data->gyro_offset_z = 0;

    /* Collect samples */
    for (uint16_t i = 0; i < samples; i++) {
        ret = icm42688p_read_gyro(dev, &gyro_data);
        if (ret < 0) {
            LOG_ERR("Failed to read gyro during calibration: %d", ret);
            return ret;
        }

        sum_x += gyro_data.x;
        sum_y += gyro_data.y;
        sum_z += gyro_data.z;

        k_sleep(K_MSEC(20)); /* 50Hz sampling for calibration */
    }

    /* Calculate offsets */
    drv_data->gyro_offset_x = sum_x / samples;
    drv_data->gyro_offset_y = sum_y / samples;
    drv_data->gyro_offset_z = sum_z / samples;

    LOG_INF("Gyro calibration complete - offsets: X=%d, Y=%d, Z=%d",
            drv_data->gyro_offset_x, drv_data->gyro_offset_y, drv_data->gyro_offset_z);

    return 0;
}

int icm42688p_configure_upper_arm(const struct device *dev)
{
    int ret;

    LOG_INF("Configuring ICM-42688-P for upper arm placement");

    /* Enable wake-on-motion interrupt for arm movements */
    ret = icm42688p_write_reg(dev, ICM42688P_REG_INT_SOURCE0, 0x08);
    if (ret < 0) {
        LOG_ERR("Failed to configure wake-on-motion: %d", ret);
        return ret;
    }

    /* Configure SMD (Significant Motion Detection) for arm movement patterns */
    ret = icm42688p_write_reg(dev, ICM42688P_REG_SMD_CONFIG, 0x50);
    if (ret < 0) {
        LOG_ERR("Failed to configure SMD: %d", ret);
        return ret;
    }

    /* Enable APEX features for advanced motion detection */
    ret = icm42688p_write_reg(dev, ICM42688P_REG_APEX_CONFIG0, 0x02);
    if (ret < 0) {
        LOG_ERR("Failed to configure APEX features: %d", ret);
        return ret;
    }

    LOG_INF("Upper arm configuration completed");
    return 0;
}

int icm42688p_detect_arm_movement(const struct device *dev, uint8_t *movement_type)
{
    icm42688p_accel_data_t accel;
    icm42688p_gyro_data_t gyro;
    uint8_t apex_data;
    float accel_magnitude, gyro_magnitude;
    int ret;

    /* Read current sensor data */
    ret = icm42688p_read_accel(dev, &accel);
    if (ret < 0) {
        return ret;
    }

    ret = icm42688p_read_gyro(dev, &gyro);
    if (ret < 0) {
        return ret;
    }

    /* Read APEX motion detection status */
    ret = icm42688p_read_reg(dev, ICM42688P_REG_APEX_DATA0, &apex_data);
    if (ret < 0) {
        return ret;
    }

    /* Calculate motion magnitudes */
    accel_magnitude = sqrtf((float)(accel.x * accel.x + accel.y * accel.y + accel.z * accel.z));
    gyro_magnitude = sqrtf((float)(gyro.x * gyro.x + gyro.y * gyro.y + gyro.z * gyro.z));

    /* Classify movement based on sensor data and upper arm characteristics */
    if (accel_magnitude < 500 && gyro_magnitude < 200) {
        *movement_type = ICM42688P_MOVEMENT_STILL;
    } else if (accel_magnitude < 2000 && gyro_magnitude < 1000) {
        if (abs(accel.y) > abs(accel.x) && abs(accel.y) > abs(accel.z)) {
            *movement_type = ICM42688P_MOVEMENT_WALKING;
        } else {
            *movement_type = ICM42688P_MOVEMENT_TYPING;
        }
    } else if (accel_magnitude < 4000) {
        if (gyro_magnitude > 2000) {
            *movement_type = ICM42688P_MOVEMENT_ARM_SWING;
        } else {
            *movement_type = ICM42688P_MOVEMENT_RUNNING;
        }
    } else {
        *movement_type = ICM42688P_MOVEMENT_EXERCISE;
    }

    return 0;
}

/* Static helper functions */

static int icm42688p_write_reg(const struct device *dev, uint8_t reg, uint8_t value)
{
    icm42688p_data_t *drv_data = dev->data;
    uint8_t tx_buf[2] = {reg, value};

    return i2c_write(drv_data->i2c_dev, tx_buf, sizeof(tx_buf), drv_data->i2c_addr);
}

static int icm42688p_read_reg(const struct device *dev, uint8_t reg, uint8_t *value)
{
    icm42688p_data_t *drv_data = dev->data;

    return i2c_write_read(drv_data->i2c_dev, drv_data->i2c_addr,
                         &reg, 1, value, 1);
}

static int icm42688p_read_regs(const struct device *dev, uint8_t reg, uint8_t *data, size_t len)
{
    icm42688p_data_t *drv_data = dev->data;

    return i2c_write_read(drv_data->i2c_dev, drv_data->i2c_addr,
                         &reg, 1, data, len);
}

static int icm42688p_verify_chip_id(const struct device *dev)
{
    uint8_t chip_id;
    int ret;

    ret = icm42688p_read_reg(dev, ICM42688P_REG_WHO_AM_I, &chip_id);
    if (ret < 0) {
        LOG_ERR("Failed to read WHO_AM_I register: %d", ret);
        return ret;
    }

    if (chip_id != ICM42688P_WHO_AM_I_VALUE) {
        LOG_ERR("Invalid chip ID: expected 0x%02X, got 0x%02X", 
                ICM42688P_WHO_AM_I_VALUE, chip_id);
        return -ENODEV;
    }

    LOG_INF("ICM-42688-P chip ID verified: 0x%02X", chip_id);
    return 0;
}

static void icm42688p_calculate_scales(icm42688p_data_t *drv_data)
{
    /* Calculate accelerometer scaling factor (LSB to g) */
    switch (drv_data->config.accel_fs) {
        case ICM42688P_ACCEL_FS_2G:
            drv_data->accel_scale = 2.0f / 32768.0f;
            break;
        case ICM42688P_ACCEL_FS_4G:
            drv_data->accel_scale = 4.0f / 32768.0f;
            break;
        case ICM42688P_ACCEL_FS_8G:
            drv_data->accel_scale = 8.0f / 32768.0f;
            break;
        case ICM42688P_ACCEL_FS_16G:
            drv_data->accel_scale = 16.0f / 32768.0f;
            break;
        default:
            drv_data->accel_scale = 4.0f / 32768.0f;
            break;
    }

    /* Calculate gyroscope scaling factor (LSB to dps) */
    switch (drv_data->config.gyro_fs) {
        case ICM42688P_GYRO_FS_15_625DPS:
            drv_data->gyro_scale = 15.625f / 32768.0f;
            break;
        case ICM42688P_GYRO_FS_31_25DPS:
            drv_data->gyro_scale = 31.25f / 32768.0f;
            break;
        case ICM42688P_GYRO_FS_62_5DPS:
            drv_data->gyro_scale = 62.5f / 32768.0f;
            break;
        case ICM42688P_GYRO_FS_125DPS:
            drv_data->gyro_scale = 125.0f / 32768.0f;
            break;
        case ICM42688P_GYRO_FS_250DPS:
            drv_data->gyro_scale = 250.0f / 32768.0f;
            break;
        case ICM42688P_GYRO_FS_500DPS:
            drv_data->gyro_scale = 500.0f / 32768.0f;
            break;
        case ICM42688P_GYRO_FS_1000DPS:
            drv_data->gyro_scale = 1000.0f / 32768.0f;
            break;
        case ICM42688P_GYRO_FS_2000DPS:
            drv_data->gyro_scale = 2000.0f / 32768.0f;
            break;
        default:
            drv_data->gyro_scale = 500.0f / 32768.0f;
            break;
    }

    LOG_DBG("Scales calculated - Accel: %.6f g/LSB, Gyro: %.6f dps/LSB",
            drv_data->accel_scale, drv_data->gyro_scale);
}
