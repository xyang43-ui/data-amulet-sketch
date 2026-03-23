# DATA AMULET: Wearable ESP32-CAM Sensor Unit

> **Mobile Data Node & Conceptual Ornament**
> A wearable piece of digital jewelry that captures and processes environmental data to conduct remote audiovisual performances.

## 1. Overview
The **Data Amulet** is a self-contained, portable sensor unit that integrates an **ESP32-CAM** and a high-sensitivity microphone into a compact, aesthetic enclosure. It functions as a remote node, sending analyzed control data (peaks, triggers, color signatures) to a central TouchDesigner system via Wi-Fi (MQTT).

---

## 2. The Core Questions (Sketch Requirements)

### What is it?
A wearable "data necklace" that senses the environment from the user's personal perspective. It acts as a bridge between the physical movement of the wearer and the digital visuals.

### Why does it exist?
To decouple the interaction from the desktop. It addresses **Divergent Thinking** by shifting sensors from a static position to a mobile, body-worn context, allowing for free-form exploration and performance.

### Where does it live?
**On the Body (Wearable Pendant)**. It is designed to be worn around the neck or clipped to clothing, moving with the wearer through any environment.

### When does it operate?
**Continuously**. It provides a persistent "data heartbeat" whenever powered, responding instantly to sound peaks and visual triggers in the wearer's immediate vicinity.

---

## 3. Physicality & Materials

- **Scale:** **Miniature (approx. 50mm x 50mm x 20mm)**. Light enough for comfortable, long-term wearing.
- **Materials:**
  - **Outer Shell:** CNC-machined **Walnut or Maple Wood** for an organic, talismanic aesthetic.
  - **Core Chassis:** 3D-printed **Black PLA** to house the ESP32-CAM, battery, and wiring.
  - **Faceplate:** Semi-transparent **Acrylic** to protect sensors while revealing status LEDs.
  - **Attachment:** Durable **Leather Cord** or metallic ball chain.

---

## 4. Technical Line Drawing

```text
       _________________________
      /         [ Lanyard ]     \
     /            |   |          \
    |    _________|___|_________  |
    |   /                       \ |
    |  |   ___________________   ||
    |  |  |                   |  ||
    |  |  |   [ CAM LENS ]    |  || <--- ESP32-CAM Module
    |  |  |        (O)        |  ||
    |  |  |___________________|  ||
    |  |                         ||
    |  |   ( ) Mic Mesh ( )      || <--- High-Sensitivity Mic
    |  |                         ||
    |  |   [ LED ] [ LED ]       || <--- Status Indicators
    |  |_________________________||
    |                             |
     \___________________________/
      ^                         ^
      |--- Walnut/Maple Shell --|
```

---

## 5. Implementation Plan

### Phase 1: Conceptualization & Sketch (✅ Complete)
- [x] Defined core questions and divergent thinking strategy.
- [x] Generated technical line drawing and component mapping.
- [x] Detailed physical assembly and internal stacking.

### Phase 2: Firmware & Communication (Upcoming)
- [ ] ESP32-CAM local processing logic (FFT + Peak Detection).
- [ ] MQTT over Wi-Fi integration for TouchDesigner communication.
- [ ] Power management for portable LiPo battery operation.

---

## 6. Interactive Simulation
The `index.html` file features a **p5.js** simulation of the Data Amulet's internal "data flow":
1. Open the published GitHub Pages link.
2. Click the mouse to simulate a **Local Sensor Trigger** (e.g., a loud sound or a visual flash).
3. Observe how the "Amulet Core" (Amber particles) reacts to the local data peak.

---
*Developed as part of the Conductor spec-driven framework.*
