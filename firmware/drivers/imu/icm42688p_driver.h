/*
 * ICM-42688-P IMU Driver Header
 * 
 * TDK InvenSense ICM-42688-P 6-DOF Motion Tracking Device
 * Replaces BMA400 with enhanced gyroscope capabilities
 * Optimized for upper arm placement wearable applications
 */

#ifndef ICM42688P_DRIVER_H
#define ICM42688P_DRIVER_H

#include <zephyr/device.h>
#include <zephyr/drivers/i2c.h>
#include <zephyr/drivers/sensor.h>

/* ICM-42688-P I2C Address */
#define ICM42688P_I2C_ADDR         0x68

/* ICM-42688-P Register Map */
#define ICM42688P_REG_DEVICE_CONFIG     0x11
#define ICM42688P_REG_DRIVE_CONFIG      0x13
#define ICM42688P_REG_INT_CONFIG        0x14
#define ICM42688P_REG_FIFO_CONFIG       0x16
#define ICM42688P_REG_TEMP_DATA1        0x1D
#define ICM42688P_REG_TEMP_DATA0        0x1E
#define ICM42688P_REG_ACCEL_DATA_X1     0x1F
#define ICM42688P_REG_ACCEL_DATA_X0     0x20
#define ICM42688P_REG_ACCEL_DATA_Y1     0x21
#define ICM42688P_REG_ACCEL_DATA_Y0     0x22
#define ICM42688P_REG_ACCEL_DATA_Z1     0x23
#define ICM42688P_REG_ACCEL_DATA_Z0     0x24
#define ICM42688P_REG_GYRO_DATA_X1      0x25
#define ICM42688P_REG_GYRO_DATA_X0      0x26
#define ICM42688P_REG_GYRO_DATA_Y1      0x27
#define ICM42688P_REG_GYRO_DATA_Y0      0x28
#define ICM42688P_REG_GYRO_DATA_Z1      0x29
#define ICM42688P_REG_GYRO_DATA_Z0      0x2A
#define ICM42688P_REG_TMST_FSYNCH       0x2B
#define ICM42688P_REG_TMST_FSYNCL       0x2C
#define ICM42688P_REG_INT_STATUS        0x2D
#define ICM42688P_REG_FIFO_COUNTH       0x2E
#define ICM42688P_REG_FIFO_COUNTL       0x2F
#define ICM42688P_REG_FIFO_DATA         0x30
#define ICM42688P_REG_APEX_DATA0        0x31
#define ICM42688P_REG_APEX_DATA1        0x32
#define ICM42688P_REG_APEX_DATA2        0x33
#define ICM42688P_REG_APEX_DATA3        0x34
#define ICM42688P_REG_APEX_DATA4        0x35
#define ICM42688P_REG_APEX_DATA5        0x36
#define ICM42688P_REG_INTF_CONFIG0      0x4C
#define ICM42688P_REG_INTF_CONFIG1      0x4D
#define ICM42688P_REG_PWR_MGMT0         0x4E
#define ICM42688P_REG_GYRO_CONFIG0      0x4F
#define ICM42688P_REG_ACCEL_CONFIG0     0x50
#define ICM42688P_REG_GYRO_CONFIG1      0x51
#define ICM42688P_REG_GYRO_ACCEL_CONFIG0 0x52
#define ICM42688P_REG_ACCEL_CONFIG1     0x53
#define ICM42688P_REG_TMST_CONFIG       0x54
#define ICM42688P_REG_APEX_CONFIG0      0x56
#define ICM42688P_REG_SMD_CONFIG        0x57
#define ICM42688P_REG_FIFO_CONFIG1      0x5F
#define ICM42688P_REG_FIFO_CONFIG2      0x60
#define ICM42688P_REG_FIFO_CONFIG3      0x61
#define ICM42688P_REG_FSYNC_CONFIG      0x62
#define ICM42688P_REG_INT_CONFIG0       0x63
#define ICM42688P_REG_INT_CONFIG1       0x64
#define ICM42688P_REG_INT_SOURCE0       0x65
#define ICM42688P_REG_INT_SOURCE1       0x66
#define ICM42688P_REG_INT_SOURCE3       0x68
#define ICM42688P_REG_INT_SOURCE4       0x69
#define ICM42688P_REG_FIFO_LOST_PKT0    0x6C
#define ICM42688P_REG_FIFO_LOST_PKT1    0x6D
#define ICM42688P_REG_SELF_TEST_CONFIG  0x70
#define ICM42688P_REG_WHO_AM_I          0x75
#define ICM42688P_REG_REG_BANK_SEL      0x76

/* ICM-42688-P WHO_AM_I Value */
#define ICM42688P_WHO_AM_I_VALUE        0x47

/* Power Management */
#define ICM42688P_PWR_MGMT0_TEMP_DIS_MASK    0x20
#define ICM42688P_PWR_MGMT0_IDLE_MASK        0x10
#define ICM42688P_PWR_MGMT0_GYRO_MODE_MASK   0x0C
#define ICM42688P_PWR_MGMT0_ACCEL_MODE_MASK  0x03

#define ICM42688P_GYRO_MODE_OFF         0x00
#define ICM42688P_GYRO_MODE_STANDBY     0x01
#define ICM42688P_GYRO_MODE_LN          0x03
#define ICM42688P_ACCEL_MODE_OFF        0x00
#define ICM42688P_ACCEL_MODE_LP         0x02
#define ICM42688P_ACCEL_MODE_LN         0x03

/* Accelerometer Configuration */
#define ICM42688P_ACCEL_FS_SEL_MASK     0xE0
#define ICM42688P_ACCEL_ODR_MASK        0x0F

#define ICM42688P_ACCEL_FS_16G          0x00
#define ICM42688P_ACCEL_FS_8G           0x01
#define ICM42688P_ACCEL_FS_4G           0x02
#define ICM42688P_ACCEL_FS_2G           0x03

#define ICM42688P_ACCEL_ODR_32KHZ       0x01
#define ICM42688P_ACCEL_ODR_16KHZ       0x02
#define ICM42688P_ACCEL_ODR_8KHZ        0x03
#define ICM42688P_ACCEL_ODR_4KHZ        0x04
#define ICM42688P_ACCEL_ODR_2KHZ        0x05
#define ICM42688P_ACCEL_ODR_1KHZ        0x06
#define ICM42688P_ACCEL_ODR_200HZ       0x07
#define ICM42688P_ACCEL_ODR_100HZ       0x08
#define ICM42688P_ACCEL_ODR_50HZ        0x09
#define ICM42688P_ACCEL_ODR_25HZ        0x0A
#define ICM42688P_ACCEL_ODR_12_5HZ      0x0B

/* Gyroscope Configuration */
#define ICM42688P_GYRO_FS_SEL_MASK      0xE0
#define ICM42688P_GYRO_ODR_MASK         0x0F

#define ICM42688P_GYRO_FS_2000DPS       0x00
#define ICM42688P_GYRO_FS_1000DPS       0x01
#define ICM42688P_GYRO_FS_500DPS        0x02
#define ICM42688P_GYRO_FS_250DPS        0x03
#define ICM42688P_GYRO_FS_125DPS        0x04
#define ICM42688P_GYRO_FS_62_5DPS       0x05
#define ICM42688P_GYRO_FS_31_25DPS      0x06
#define ICM42688P_GYRO_FS_15_625DPS     0x07

#define ICM42688P_GYRO_ODR_32KHZ        0x01
#define ICM42688P_GYRO_ODR_16KHZ        0x02
#define ICM42688P_GYRO_ODR_8KHZ         0x03
#define ICM42688P_GYRO_ODR_4KHZ         0x04
#define ICM42688P_GYRO_ODR_2KHZ         0x05
#define ICM42688P_GYRO_ODR_1KHZ         0x06
#define ICM42688P_GYRO_ODR_200HZ        0x07
#define ICM42688P_GYRO_ODR_100HZ        0x08
#define ICM42688P_GYRO_ODR_50HZ         0x09
#define ICM42688P_GYRO_ODR_25HZ         0x0A
#define ICM42688P_GYRO_ODR_12_5HZ       0x0B

/* FIFO Configuration */
#define ICM42688P_FIFO_MODE_BYPASS      0x00
#define ICM42688P_FIFO_MODE_STREAM      0x01
#define ICM42688P_FIFO_MODE_STOP_FULL   0x02

/* Data Structures */
typedef struct {
    int16_t x;
    int16_t y;
    int16_t z;
} icm42688p_accel_data_t;

typedef struct {
    int16_t x;
    int16_t y;
    int16_t z;
} icm42688p_gyro_data_t;

typedef struct {
    uint8_t accel_fs;        /* Accelerometer full scale range */
    uint8_t accel_odr;       /* Accelerometer output data rate */
    uint8_t gyro_fs;         /* Gyroscope full scale range */
    uint8_t gyro_odr;        /* Gyroscope output data rate */
    uint8_t fifo_mode;       /* FIFO mode */
    bool temp_enabled;       /* Temperature sensor enable */
    bool low_noise_mode;     /* Low noise mode enable */
} icm42688p_config_t;

typedef struct {
    const struct device *i2c_dev;
    uint8_t i2c_addr;
    icm42688p_config_t config;
    bool initialized;
    
    /* Calibration data */
    int16_t accel_offset_x;
    int16_t accel_offset_y;
    int16_t accel_offset_z;
    int16_t gyro_offset_x;
    int16_t gyro_offset_y;
    int16_t gyro_offset_z;
    
    /* Scaling factors */
    float accel_scale;
    float gyro_scale;
} icm42688p_data_t;

/* Function Prototypes */

/**
 * @brief Initialize ICM-42688-P sensor
 * @param dev Pointer to device structure
 * @return 0 on success, negative error code on failure
 */
int icm42688p_init(const struct device *dev);

/**
 * @brief Configure ICM-42688-P sensor
 * @param dev Pointer to device structure  
 * @param config Pointer to configuration structure
 * @return 0 on success, negative error code on failure
 */
int icm42688p_configure(const struct device *dev, const icm42688p_config_t *config);

/**
 * @brief Read accelerometer data
 * @param dev Pointer to device structure
 * @param data Pointer to accelerometer data structure
 * @return 0 on success, negative error code on failure
 */
int icm42688p_read_accel(const struct device *dev, icm42688p_accel_data_t *data);

/**
 * @brief Read gyroscope data
 * @param dev Pointer to device structure
 * @param data Pointer to gyroscope data structure
 * @return 0 on success, negative error code on failure
 */
int icm42688p_read_gyro(const struct device *dev, icm42688p_gyro_data_t *data);

/**
 * @brief Read temperature data
 * @param dev Pointer to device structure
 * @param temp_celsius Pointer to temperature value in Celsius
 * @return 0 on success, negative error code on failure
 */
int icm42688p_read_temperature(const struct device *dev, float *temp_celsius);

/**
 * @brief Read FIFO data
 * @param dev Pointer to device structure
 * @param buffer Pointer to buffer for FIFO data
 * @param buffer_size Size of buffer in bytes
 * @param bytes_read Pointer to store number of bytes read
 * @return 0 on success, negative error code on failure
 */
int icm42688p_read_fifo(const struct device *dev, uint8_t *buffer, 
                        size_t buffer_size, size_t *bytes_read);

/**
 * @brief Set power mode
 * @param dev Pointer to device structure
 * @param accel_mode Accelerometer power mode
 * @param gyro_mode Gyroscope power mode
 * @return 0 on success, negative error code on failure
 */
int icm42688p_set_power_mode(const struct device *dev, uint8_t accel_mode, uint8_t gyro_mode);

/**
 * @brief Perform self-test
 * @param dev Pointer to device structure
 * @return 0 on success, negative error code on failure
 */
int icm42688p_self_test(const struct device *dev);

/**
 * @brief Reset sensor
 * @param dev Pointer to device structure
 * @return 0 on success, negative error code on failure
 */
int icm42688p_reset(const struct device *dev);

/**
 * @brief Calibrate gyroscope offset
 * @param dev Pointer to device structure
 * @param samples Number of samples for calibration
 * @return 0 on success, negative error code on failure
 */
int icm42688p_calibrate_gyro(const struct device *dev, uint16_t samples);

/* Upper Arm Optimized Functions */

/**
 * @brief Configure for upper arm placement optimization
 * @param dev Pointer to device structure
 * @return 0 on success, negative error code on failure
 */
int icm42688p_configure_upper_arm(const struct device *dev);

/**
 * @brief Detect arm movement patterns
 * @param dev Pointer to device structure
 * @param movement_type Detected movement type
 * @return 0 on success, negative error code on failure
 */
int icm42688p_detect_arm_movement(const struct device *dev, uint8_t *movement_type);

/* Movement types for upper arm placement */
#define ICM42688P_MOVEMENT_STILL        0x00
#define ICM42688P_MOVEMENT_WALKING      0x01
#define ICM42688P_MOVEMENT_RUNNING      0x02
#define ICM42688P_MOVEMENT_ARM_SWING    0x03
#define ICM42688P_MOVEMENT_TYPING       0x04
#define ICM42688P_MOVEMENT_EXERCISE     0x05

#endif /* ICM42688P_DRIVER_H */
