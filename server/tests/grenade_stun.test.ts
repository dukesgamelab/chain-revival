import assert from "node:assert/strict";
import { test } from "node:test";
import { GRENADE_STUN_MIN_SEC, stunDurationAtDistance } from "../src/grenade_system";

test("grenade stun is at least 5s anywhere in the blast", () => {
  assert.equal(GRENADE_STUN_MIN_SEC, 5.0);
  assert.equal(stunDurationAtDistance(0), 6.0);
  assert.equal(stunDurationAtDistance(1), 5.0);
  assert.equal(stunDurationAtDistance(2), 5.0);
});

import { executeGrenade, processGrenadeExplosions } from "../src/grenade_system";
import { LocalMatch } from "../src/match";

test("accepted throws report the remaining grenade count and pending fuse", () => {
  const match = new LocalMatch("ff_farm", { startDriver: false });
  const state = match.gameState;
  const soldier = state.getSoldier(1, 1)!;
  const before = soldier.grenadeCount;
  const intent = { type: "grenade_command" as const, requestId: "throw-1", teamId: 1, soldierId: 1, targetCell: soldier.gridPosition };
  const result = executeGrenade(state, intent, 1);
  assert.equal(result.success, true);
  assert.equal(result.grenadeCount, before - 1);
  assert.ok(result.grenadeExplodeAtMsec! > 0);
  assert.equal(soldier.toSnapshot().grenadeExplodeAtMsec, result.grenadeExplodeAtMsec);
  assert.deepEqual(soldier.toSnapshot().pendingGrenadeTarget, result.targetCell);
  assert.equal(executeGrenade(state, { ...intent, requestId: "duplicate" }, 1).success, false);
  assert.equal(soldier.grenadeCount, before - 1);
  state.clock.advanceMsec(result.grenadeExplodeAtMsec! + 1);
  assert.equal(processGrenadeExplosions(state).explosions.length, 1);
  assert.equal(soldier.toSnapshot().grenadeExplodeAtMsec, 0);
});
