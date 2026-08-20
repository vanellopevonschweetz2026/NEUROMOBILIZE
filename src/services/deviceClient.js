/** Safe demo transport. Replace only after a certified hardware protocol exists. */
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class DemoDeviceClient {
  status = "disconnected";
  listener = () => {};
  snapshot = () => ({ status: this.status, name: "NM Adaptive Pack · Demo", battery: 82, firmware: "demo-0.4.2", transport: "Simulated secure link" });
  subscribe(listener) { this.listener = listener; listener(this.snapshot()); return () => { this.listener = () => {}; }; }
  async connect() { if (this.status === "connecting") return; this.status = "connecting"; this.listener(this.snapshot()); await wait(800); this.status = "connected"; this.listener(this.snapshot()); return this.snapshot(); }
  disconnect() { this.status = "disconnected"; this.listener(this.snapshot()); }
  emergencyStop() { this.listener(this.snapshot()); return { acknowledged: true, simulated: true }; }
}
export const deviceClient = new DemoDeviceClient();
