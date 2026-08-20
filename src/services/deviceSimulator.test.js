import { describe, expect, it, vi } from "vitest";
import { NeuromobilizeSimulator } from "./deviceSimulator";

describe("NEUROMOBILIZE simulator safety transitions", () => {
  it("connects and deploys only selected modules", async () => {
    const device = new NeuromobilizeSimulator(); vi.useFakeTimers();
    const connect = device.connect(); await vi.advanceTimersByTimeAsync(500); await connect;
    device.setAssistance("Upper-body"); const deploy = device.deploy(); await vi.advanceTimersByTimeAsync(700); await deploy;
    expect(device.snapshot().limbs.leftArm).toBe("active"); expect(device.snapshot().limbs.leftLeg).toBe("stowed"); vi.useRealTimers();
  });
  it("emergency stop immediately stows all simulated limbs", () => {
    const device = new NeuromobilizeSimulator(); device.state.limbs.leftLeg = "active"; device.emergencyStop();
    expect(device.snapshot().system).toBe("emergency"); expect(Object.values(device.snapshot().limbs)).toEqual(["stowed", "stowed", "stowed", "stowed"]);
  });
});
