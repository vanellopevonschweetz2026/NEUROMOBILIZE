# NEUROMOBILIZE

A responsive, accessible assistive-technology dashboard prototype for the NEUROMOBILIZE adaptive backpack concept.

> **Safety note:** This is a software demonstration, not a medical device or clinically validated assistive system. Its device layer is simulated: it never sends signals to physical hardware.

## Features

- Clear system, connection and safety status
- Safe simulated device connection with connect/disconnect states
- Confirmation-gated emergency-stop flow (simulated)
- Assistive feature cards that explicitly state demo-only behaviour
- Accessibility controls, keyboard focus styling and reduced-motion support
- Responsive desktop, tablet and phone layout
- A replaceable device-client abstraction ready for future certified BLE/Web Serial integration

## Run locally

Prerequisite: Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the printed local URL (normally `http://localhost:5173`).

## Verify

```bash
npm test
npm run build
```

## Hardware integration

The demo transport lives in `src/services/deviceClient.js`. Replace it only after implementing the device protocol, authentication, reliability handling, clinical/safety review and an appropriate emergency-stop path. Do not connect unvalidated hardware to this prototype.
