---
name: Hardware Evaluation Phase
about: Set up and validate nRF52840-DK development environment
title: 'Hardware Evaluation Phase - nRF52840 Development Kit Setup'
labels: ['phase-1', 'hardware', 'high-priority']
assignees: ''
---

# Hardware Evaluation Phase - nRF52840 Development Kit Setup

## 📋 Description
Set up and validate the nRF52840-DK development environment for upper arm wearable prototyping.

## 🎯 Acceptance Criteria
- [ ] nRF52840-DK boots and connects via J-Link
- [ ] nRF Connect SDK environment configured
- [ ] RTT logging functional
- [ ] I²C bus operational (SDA/SCL pins configured)
- [ ] Basic firmware builds and flashes successfully

## 🛠️ Tasks

### Hardware Components (Updated List - €190 total):
- [ ] **nRF52840-DK Development Kit** (€45) ✅ Already owned
- [ ] **MAX86141 Evaluation Board** (€85) - **UPGRADE NEEDED**
  - Current: MAX30101 (consumer-grade)
  - Needed: MAX86141 (medical-grade, better for upper arm)
- [ ] **ICM-42688-P Breakout Board** (€30) ✅ Already owned
  - 6-DOF IMU (replaces separate accel/gyro)
- [ ] **MAX30205 Temperature Sensor** (€15) ✅ Already owned
- [ ] **Breadboard + Jumperwires** (€15)

### Development Environment Setup:
- [ ] Install nRF Connect SDK
- [ ] Configure VS Code with nRF extensions
- [ ] Update firmware drivers for new sensor configuration
- [ ] Test I²C communication with all sensors
- [ ] Validate power consumption measurement setup

## 📊 Success Metrics

- Hardware boots within 30 seconds
- I²C bus scan detects all 3 sensors (MAX86141, ICM-42688-P, MAX30205)
- Current consumption <12mA in active mode
- RTT logging shows all sensor register reads
- ICM-42688-P provides both accel and gyro data

## 🔧 Firmware Updates Needed

- [ ] Update PPG driver from MAX30101 to MAX86141
- [ ] Replace BMA400 driver with ICM-42688-P driver
- [ ] Update sensor fusion to use 6-DOF data
- [ ] Optimize upper arm placement algorithms

## 📝 Implementation Notes
- Follow [firmware/README.md](../../firmware/README.md) for setup instructions
- Use existing firmware architecture in `firmware/drivers/` as foundation
- Reference [DEVELOPMENT_ROADMAP.md](../../DEVELOPMENT_ROADMAP.md) for Phase 1 details

**Priority:** High  
**Estimated Time:** 2-3 weeks (due to driver updates)  
**Dependencies:** MAX86141 procurement + firmware migration  
**Phase:** 1 - Hardware Prototyping
