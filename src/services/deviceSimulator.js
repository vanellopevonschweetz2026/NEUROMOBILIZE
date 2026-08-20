/**
 * Simulation-only control adapter. UI code consumes this interface; a future
 * BLE adapter can implement the same subscribe/connect/command contract.
 */
export const LIMBS = ["leftArm", "rightArm", "leftLeg", "rightLeg"];
export const limbLabels = { leftArm: "Left arm", rightArm: "Right arm", leftLeg: "Left leg", rightLeg: "Right leg" };
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const stamp = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });

export class NeuromobilizeSimulator {
  constructor() { this.listeners = new Set(); this.reset(); }
  reset() { this.state = { connection: "disconnected", system: "standby", mode: "Standby", battery: 82, safety: "Safe", selected: new Set(LIMBS), limbs: Object.fromEntries(LIMBS.map((id) => [id, "stowed"])), log: [{ id: 1, time: stamp(), text: "System entered standby", kind: "info" }] }; }
  snapshot() { const { selected, ...rest } = this.state; return { ...rest, selected: [...selected] }; }
  subscribe(listener) { this.listeners.add(listener); listener(this.snapshot()); return () => this.listeners.delete(listener); }
  emit(text, kind = "info") { this.state.log = [{ id: Date.now() + Math.random(), time: stamp(), text, kind }, ...this.state.log].slice(0, 30); this.listeners.forEach((listener) => listener(this.snapshot())); }
  async connect() { if (this.state.connection !== "disconnected") return; this.state.connection = "connecting"; this.emit("Connection requested"); await delay(450); this.state.connection = "connected"; this.emit("Device connected", "success"); }
  disconnect() { this.safeShutdown("Device disconnected"); this.state.connection = "disconnected"; this.emit("Device disconnected", "warning"); }
  setMode(mode) { if (this.state.connection !== "connected" || this.state.system === "emergency") return; this.state.mode = mode; this.state.system = mode === "Standby" ? "standby" : "ready"; this.emit(`Assistance mode changed to ${mode}`); }
  selectLimb(id) { if (!LIMBS.includes(id)) return; this.state.selected.has(id) ? this.state.selected.delete(id) : this.state.selected.add(id); this.emit(`${limbLabels[id]} ${this.state.selected.has(id) ? "selected" : "deselected"}`); }
  setAssistance(profile) { const groups = { "Upper-body": ["leftArm", "rightArm"], "Lower-body": ["leftLeg", "rightLeg"], "Left-side": ["leftArm", "leftLeg"], "Right-side": ["rightArm", "rightLeg"], "Full-body": LIMBS, "Custom": [...this.state.selected] }; this.state.selected = new Set(groups[profile] || []); this.emit(`Assistance profile set to ${profile}`); }
  async deploy() { if (this.state.connection !== "connected" || this.state.system === "emergency" || !this.state.selected.size) return; const ids = [...this.state.selected].filter((id) => this.state.limbs[id] === "stowed"); if (!ids.length) return; ids.forEach((id) => { this.state.limbs[id] = "deploying"; }); this.state.system = "moving"; this.emit("Limb deployment started"); await delay(600); if (this.state.system === "emergency") return; ids.forEach((id) => { this.state.limbs[id] = "active"; }); this.state.system = "ready"; this.emit("Selected limbs deployed", "success"); }
  async retract() { const ids = LIMBS.filter((id) => ["active", "deployed"].includes(this.state.limbs[id])); if (!ids.length) return; ids.forEach((id) => { this.state.limbs[id] = "returning"; }); this.state.system = "moving"; this.emit("Limb retraction started"); await delay(600); ids.forEach((id) => { this.state.limbs[id] = "stowed"; }); this.state.system = "standby"; this.emit("Limbs retracted", "success"); }
  stop() { LIMBS.forEach((id) => { if (["deploying", "returning"].includes(this.state.limbs[id])) this.state.limbs[id] = "stowed"; }); this.state.system = "standby"; this.emit("Movement stopped; system standing by", "warning"); }
  emergencyStop() { this.safeShutdown("Emergency stop activated"); this.state.system = "emergency"; this.state.mode = "Emergency Stop"; this.state.safety = "Emergency stop active"; this.emit("Emergency stop activated", "danger"); }
  resetFault() { if (this.state.system !== "emergency") return; this.state.system = "standby"; this.state.mode = "Standby"; this.state.safety = "Safe"; this.emit("Emergency state cleared; system entered standby", "success"); }
  safeShutdown(event) { LIMBS.forEach((id) => { this.state.limbs[id] = "stowed"; }); this.state.system = "standby"; this.state.mode = "Standby"; }
}
export const simulator = new NeuromobilizeSimulator();
