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
- [ ] Order hardware components (~€185 total):
  - nRF52840-DK Development Kit (€45)
  - MAX86141 Evaluation Board (€80)
  - BMA400 Breakout Board (€25)
  - MAX30205 Temperature Sensor (€15)
  - Breadboard + Jumperwires (€20)
- [ ] Install nRF Connect SDK
- [ ] Configure VS Code with nRF extensions
- [ ] Test basic GPIO and I²C functionality
- [ ] Validate power consumption measurement setup

## 📊 Success Metrics
- Hardware boots within 30 seconds
- I²C bus scan detects connected sensors
- Current consumption <10mA in active mode
- RTT logging shows sensor register reads

## 📝 Implementation Notes
- Follow [firmware/README.md](../../firmware/README.md) for setup instructions
- Use existing firmware architecture in `firmware/drivers/` as foundation
- Reference [DEVELOPMENT_ROADMAP.md](../../DEVELOPMENT_ROADMAP.md) for Phase 1 details

**Priority:** High  
**Estimated Time:** 1-2 weeks  
**Dependencies:** Hardware procurement  
**Phase:** 1 - Hardware Prototyping
