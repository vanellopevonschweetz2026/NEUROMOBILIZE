# NEUROMOBILIZE

NEUROMOBILIZE is an accessible **simulation/prototype** control interface for a conceptual wearable/backpack-style assistive-limb system. It is not a medical device and does not communicate with physical hardware.

## What is implemented

- A system dashboard for connection, battery, operating mode, safety and active-module state
- A visual wearable core with left/right arm and leg module state indicators
- Safe simulated states: stowed, deploying, active, returning, unavailable and fault-ready presentation
- User-selected assistance profiles (upper, lower, left, right, full body or custom), with no diagnosis or inferred needs
- Confirmed simulated deploy/retract controls, Stop, Emergency Stop, reset, safe disconnect and an activity log
- Accessibility settings for high contrast, larger text and reduced motion
- A separable simulator control adapter in `src/services/deviceSimulator.js`, ready for a future validated BLE adapter implementing the same contract

## Run and verify

Requires Node.js 18+.

```bash
npm install
npm run dev
npm test
npm run build
```

## Safety and hardware limitation

All motion, faults, connection state and emergency actions are simulated. Emergency Stop immediately stows simulated modules and enters a safe simulated state. Bluetooth/BLE transport, sensors, actuators, physical limb control, authentication and clinical/safety validation are **not implemented**. They must be implemented and independently validated before any physical device integration is considered.
