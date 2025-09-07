# Sensor Specifications - Whoop Alternative

**Last Updated:** September 7, 2025  
**Status:** Final Specification for Phase 1 Hardware Prototyping

## 🎯 **Final Sensor Configuration**

This document defines the **definitive sensor configuration** for the Whoop Alternative project, eliminating previous inconsistencies between documentation files.

### **Primary Sensors (Upper Arm Placement)**

#### **1. PPG Sensor: MAX86141EFD+**
- **Manufacturer:** Maxim Integrated (now Analog Devices)
- **Type:** Medical-grade Photoplethysmogram Analog Front-End
- **Package:** 14-pin TDFN-EP (3.0mm × 4.4mm)
- **Interface:** I²C (0x57/0x58)
- **Supply Voltage:** 1.8V (Core), 3.3V (LED)
- **Current Consumption:** 1.2mA (typical), 0.7μA (shutdown)

**Key Features:**
```c
// Hardware Specifications
#define MAX86141_LED_CHANNELS       4    // Red, IR, Green, Blue
#define MAX86141_SAMPLE_RATE_MAX    4096 // Hz
#define MAX86141_ADC_RESOLUTION     19   // bits
#define MAX86141_FIFO_DEPTH         128  // samples
#define MAX86141_I2C_ADDRESS        0x57
```

**Advantages over MAX30101:**
- ✅ Medical-grade accuracy vs. consumer-grade
- ✅ Better SNR for upper arm placement (thicker tissue)
- ✅ 4-channel LEDs vs. 2-channel
- ✅ Improved motion artifact rejection
- ✅ Lower power consumption

#### **2. IMU Sensor: ICM-42688-P**
- **Manufacturer:** TDK InvenSense
- **Type:** 6-DOF Motion Tracking (3-axis Gyro + 3-axis Accel)
- **Package:** 14-pin LGA (2.5mm × 3.0mm)
- **Interface:** I²C (0x68/0x69) or SPI
- **Supply Voltage:** 1.71V - 3.6V
- **Current Consumption:** 1.4mA (high-performance), 14μA (low-power)

**Key Features:**
```c
// Hardware Specifications
#define ICM42688P_GYRO_RANGE_MAX    2000  // ±2000 dps
#define ICM42688P_ACCEL_RANGE_MAX   16    // ±16g
#define ICM42688P_ODR_MAX           8000  // Hz
#define ICM42688P_FIFO_SIZE         2048  // bytes
#define ICM42688P_I2C_ADDRESS       0x68
```

**Advantages over BMA400:**
- ✅ 6-DOF vs. 3-DOF (adds gyroscope)
- ✅ Higher sample rates (8kHz vs. 800Hz)
- ✅ Better step counting algorithms
- ✅ Advanced motion wake-up features
- ✅ Built-in Digital Motion Processor (DMP)

#### **3. Temperature Sensor: MAX30205MTA+**
- **Manufacturer:** Maxim Integrated (now Analog Devices)
- **Type:** Human Body Temperature Sensor
- **Package:** 6-pin μDFN (2.0mm × 2.0mm)
- **Interface:** I²C (0x48-0x4F)
- **Supply Voltage:** 2.7V - 3.3V
- **Current Consumption:** 600μA (conversion), 2.3μA (shutdown)

**Key Features:**
```c
// Hardware Specifications
#define MAX30205_RESOLUTION         0.00390625f  // °C (1/256)
#define MAX30205_ACCURACY           0.1f         // °C (±0.1°C)
#define MAX30205_RANGE_MIN          28.0f        // °C
#define MAX30205_RANGE_MAX          39.0f        // °C
#define MAX30205_I2C_ADDRESS        0x48
```

### **System Integration**

#### **I²C Bus Configuration**
```c
// Primary I²C Bus (I2C0)
Bus Speed: 400kHz (Fast Mode)
├── MAX86141 (0x57) - PPG Sensor
├── ICM-42688-P (0x68) - IMU Sensor  
└── MAX30205 (0x48) - Temperature Sensor

// Power sequencing
1. 3.3V Rail stable
2. Temperature sensor init (fastest)
3. IMU sensor init & calibration
4. PPG sensor init (most complex)
```

#### **Power Budget Analysis**
```
Active Mode (Continuous Monitoring):
- MAX86141: 1.2mA @ 3.3V = 4.0mW
- ICM-42688-P: 1.4mA @ 3.3V = 4.6mW  
- MAX30205: 0.6mA @ 3.3V = 2.0mW
- nRF52840: 8.0mA @ 3.3V = 26.4mW
Total: 11.2mA @ 3.3V = 37.0mW

Sleep Mode (Data Processing):
- MAX86141: 0.7μA = 0.002mW
- ICM-42688-P: 14μA = 0.046mW
- MAX30205: 2.3μA = 0.008mW  
- nRF52840: 1.5mA = 5.0mW
Total: 1.5mA @ 3.3V = 5.0mW
```

### **Development Hardware (Phase 1)**

#### **Evaluation Boards**
```
Development Kit Setup:
├── nRF52840-DK (€45) - Main MCU board
├── MAX86141 Evaluation Kit (€85) - PPG sensor
├── ICM-42688-P Breakout (€30) - IMU sensor
├── MAX30205 Breakout (€15) - Temperature sensor
└── Breadboard + Wires (€15)

Total: €190
```

#### **Migration from Previous Specs**
```
Changed Components:
❌ MAX30101 → ✅ MAX86141 (PPG upgrade)
❌ BMA400 → ✅ ICM-42688-P (IMU upgrade)
✅ MAX30205 (unchanged)

Firmware Impact:
- PPG driver interface remains compatible
- IMU driver needs gyroscope support addition
- I²C addresses updated
- Power management profiles updated
```

### **Validation Requirements**

#### **Signal Quality Targets**
```
Heart Rate Accuracy:
- Resting: RMSE ≤ 2 bpm vs. chest strap
- Exercise: RMSE ≤ 5 bpm vs. chest strap
- Recovery: RMSE ≤ 3 bpm vs. chest strap

HRV Accuracy:
- RMSSD: ≤ 5ms deviation vs. Polar H10
- SDNN: ≤ 8ms deviation vs. medical ECG

Motion Artifacts:
- Step counting: 95% accuracy vs. manual count
- Activity recognition: 90% classification accuracy
```

## 🔗 **Reference Documentation**

- [Hardware Evaluation Issue](../.github/ISSUE_TEMPLATE/01-hardware-evaluation.md)
- [Sensor Integration Issue](../.github/ISSUE_TEMPLATE/02-sensor-integration.md)  
- [Signal Flow Documentation](../SIGNAL_FLOW.md)
- [Firmware Architecture](../firmware/SENSOR_ARCHITECTURE.md)

---

**Note:** This specification supersedes all previous sensor references in the codebase. All documentation should reference these components going forward.
