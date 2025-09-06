# GitHub Issues Templates - Phase 1 Hardware Prototyping

Diese Issue Templates sind für **Phase 1: Hardware Prototyping** des Whoop Alternative Projekts erstellt.

## 📋 Issue Übersicht

### 🔧 [01 - Hardware Evaluation Phase](./01-hardware-evaluation.md)
**Priorität:** Hoch | **Dauer:** 1-2 Wochen  
Setup und Validierung der nRF52840-DK Entwicklungsumgebung.

**Hauptaufgaben:**
- Hardware beschaffen (~€185)
- nRF Connect SDK einrichten
- I²C Bus und GPIO Tests
- Stromverbrauchsmessung

### 🔌 [02 - Sensor Integration Tasks](./02-sensor-integration.md)
**Priorität:** Hoch | **Dauer:** 2-3 Wochen  
Implementierung der Sensortreiber für MAX86141, BMA400, MAX30205.

**Hauptaufgaben:**
- PPG Sensor Treiber (MAX86141)
- IMU Treiber mit Interrupts (BMA400)
- Temperatursensor Integration (MAX30205)
- Sensor Fusion Pipeline

### 📊 [03 - PPG Signal Quality Testing](./03-ppg-signal-quality.md)
**Priorität:** Kritisch | **Dauer:** 2-3 Wochen  
Validierung der PPG Signalqualität am Oberarm.

**Hauptaufgaben:**
- Herzrate-Genauigkeit >95%
- Motion Artifact Rejection
- 24h Kontinuierliche Überwachung
- Signalqualität bei verschiedenen Hauttypen

### 📱 [04 - BLE Heart Rate Service Demo](./04-ble-heart-rate-service.md)
**Priorität:** Medium | **Dauer:** 2-3 Wochen  
BLE Heart Rate Service für Echtzeitdatenübertragung.

**Hauptaufgaben:**
- BLE Heart Rate Service (0x180D)
- Flutter App Integration
- RR-Interval für HRV
- Connection Stability Testing

## 🎯 Phase 1 Erfolgsmetriken

- **Hardware Setup:** nRF52840-DK funktional in <1 Woche
- **Sensor Integration:** Alle 3 Sensoren liefern valide Daten
- **PPG Qualität:** >95% HR-Genauigkeit vs. Referenzgerät
- **BLE Demo:** Stable Verbindung mit <100ms Latenz

## 📝 Verwendung

1. **GitHub Issues erstellen:** Kopiere den Inhalt jeder Datei in ein neues GitHub Issue
2. **Labels hinzufügen:** Verwende die vorgeschlagenen Labels für bessere Organisation
3. **Milestone zuweisen:** Alle Issues gehören zu "Phase 1 - Hardware Prototyping"
4. **Dependencies beachten:** Reihenfolge: 01 → 02 → 03 → 04

## 🔗 Referenzen

- [DEVELOPMENT_ROADMAP.md](../../DEVELOPMENT_ROADMAP.md) - Vollständiger Entwicklungsplan
- [firmware/README.md](../../firmware/README.md) - Firmware Setup Anleitung
- [SIGNAL_FLOW.md](../../SIGNAL_FLOW.md) - Sensor-zu-App Pipeline
- [UPPER_ARM_MIGRATION_RESULTS.md](../../UPPER_ARM_MIGRATION_RESULTS.md) - Oberarm Optimierung

---

**Status:** Ready for Implementation  
**Phase:** 1 - Hardware Prototyping  
**Geschätzte Gesamtzeit:** 6-8 Wochen  
**Budget:** ~€185 für Evaluations-Hardware
