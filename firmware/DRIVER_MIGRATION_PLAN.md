# Firmware Driver Migration - MAX86141 + ICM-42688-P

## 🔄 Driver Migration Plan

### Current Drivers (to be replaced)
```
firmware/drivers/
├── ppg/
│   ├── max30101.h     ❌ Replace with MAX86141
│   └── max30101.c
├── imu/
│   ├── bma400.h       ❌ Replace with ICM-42688-P
│   └── bma400.c
└── temperature/
    ├── max30205.h     ✅ Keep unchanged
    └── max30205.c
```

### New Driver Structure
```
firmware/drivers/
├── ppg/
│   ├── max86141.h     🆕 Medical-grade PPG
│   ├── max86141.c
│   └── max86141_config.h
├── imu/
│   ├── icm42688p.h    🆕 6-DOF IMU
│   ├── icm42688p.c
│   └── icm42688p_config.h
└── temperature/
    ├── max30205.h     ✅ Unchanged
    └── max30205.c
```

## 📋 Migration Tasks

### Phase 1: MAX86141 PPG Driver
- [ ] Create MAX86141 register definitions
- [ ] Implement upper arm optimized LED configuration
- [ ] Update PPG pipeline for MAX86141 FIFO format
- [ ] Migrate existing MAX30101 algorithms

### Phase 2: ICM-42688-P 6-DOF Driver  
- [ ] Create ICM-42688-P register map
- [ ] Implement accelerometer + gyroscope initialization
- [ ] Add motion detection with 6-DOF fusion
- [ ] Update sensor fusion algorithms

### Phase 3: Integration Testing
- [ ] I²C address conflict resolution
- [ ] Power consumption validation
- [ ] Real-time data pipeline testing
- [ ] Signal quality comparison

## 🎯 Expected Performance Improvements

| Metric | Old (MAX30101+BMA400) | New (MAX86141+ICM-42688-P) |
|--------|------------------------|----------------------------|
| PPG SNR | 15dB (wrist optimized) | 20dB (upper arm optimized) |
| IMU Resolution | 12-bit | 16-bit |
| Motion Detection | Accel only | 6-DOF fusion |
| Power Consumption | ~8mA | ~10mA |
| Signal Stability | Good | Excellent |

## 🔧 Code Changes Required

### Sensor Manager Updates
```c
// OLD: sensor_manager.c
typedef struct {
    max30101_t ppg_sensor;
    bma400_t imu_sensor;
    max30205_t temp_sensor;
} sensor_config_t;

// NEW: sensor_manager.c
typedef struct {
    max86141_t ppg_sensor;      // ✅ Upgraded
    icm42688p_t imu_sensor;     // ✅ Upgraded
    max30205_t temp_sensor;     // ✅ Unchanged
} sensor_config_t;
```

### PPG Pipeline Updates
```c
// Update FIFO reading for MAX86141
// LED current optimization for upper arm
// Enhanced noise filtering
```

### IMU Algorithm Updates
```c
// Add gyroscope data to motion detection
// 6-DOF sensor fusion
// Enhanced activity classification
```

## 📊 Validation Criteria

### MAX86141 Validation
- [ ] PPG signal quality >20dB SNR at upper arm
- [ ] Heart rate accuracy >95% vs reference
- [ ] LED current optimization complete
- [ ] Power consumption <5mA for PPG subsystem

### ICM-42688-P Validation  
- [ ] 16-bit resolution data acquisition
- [ ] Motion detection with <500ms latency
- [ ] 6-DOF fusion operational
- [ ] Power consumption <3mA for IMU subsystem

### Integration Validation
- [ ] All 3 sensors operational simultaneously
- [ ] I²C bus speed optimization (400kHz)
- [ ] Total system power <12mA
- [ ] Real-time data streaming functional

**Estimated Migration Time:** 2-3 weeks  
**Priority:** Critical for Phase 1 success
