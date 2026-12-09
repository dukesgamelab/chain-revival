import assert from "node:assert/strict";
import { test } from "node:test";
import type { WebSocket } from "ws";
import { LocalMatch, type MatchEndedInfo } from "../src/match";
import { END_CAUSE_EXTERMINATION, WINNER_USA } from "../src/scenario_rules";
import { MATCH_ID, TEAM_GERMANY, TEAM_USA } from "../src/types";

function fakeClient() {
  const messages: Record<string, unknown>[] = [];
  const ws = {
    readyState: 1, OPEN: 1,
    send(text: string) { messages.push(JSON.parse(text)); },
  } as unknown as WebSocket;
  return { ws, messages };
}

test("private Survival starts with one ready human; human multiplayer still waits for its second side", () => {
  const solo = new LocalMatch("ff_farm_survival", {
    matchId: "solo-survival-test", singlePlayerTeam: TEAM_USA, survival: true,
  });
  const human = new LocalMatch("ff_farm");
  try {
    const usa = fakeClient();
    solo.attachClient("solo-usa", usa.ws);
    solo.setClientTeam("solo-usa", TEAM_USA);
    solo.sendSnapshot(usa.ws);
    assert.equal(solo.matchPhase, "created");
    assert.equal(usa.messages.find(m => m.type === "match_snapshot")?.matchId, "solo-survival-test");
    assert.equal(usa.messages.find(m => m.type === "match_snapshot")?.mapId, "ff_farm_survival");
    assert.equal(solo.gameState.soldiersOnTeam(TEAM_GERMANY).length, 4);
    solo.handleClientReady("solo-usa");
    assert.equal(solo.matchPhase, "running");

    const versus = fakeClient();
    human.attachClient("human-usa", versus.ws);
    human.setClientTeam("human-usa", TEAM_USA);
    human.handleClientReady("human-usa");
    assert.equal(human.matchPhase, "created");
    assert.equal(human.matchId, MATCH_ID);
    assert.ok(!versus.messages.some(m => m.type === "match_starting"));
  } finally {
    solo.dispose();
    human.dispose();
  }
});

test("wiping out the first wave yields one unranked Survival result from the server", () => {
  const match = new LocalMatch("ff_farm_survival", {
    matchId: "solo-wave-clear", singlePlayerTeam: TEAM_USA, survival: true, startDriver: false,
  });
  try {
    const ended: MatchEndedInfo[] = [];
    const { ws, messages } = fakeClient();
    match.attachClient("solo-usa", ws);
    match.setClientTeam("solo-usa", TEAM_USA);
    match.onMatchEnded = info => ended.push(info);
    // Reproduce the elimination condition in a fixture; never a network command.
    for (const enemy of match.gameState.soldiersOnTeam(TEAM_GERMANY)) enemy.isDead = true;
    match.gameState.scenario.killPoints[TEAM_USA] = 16;
    for (let i = 0; i < 20; i++) match.advanceRealtime(50);
    assert.equal(match.matchPhase, "ended");
    assert.equal(ended.length, 1);
    assert.equal(ended[0].endCause, END_CAUSE_EXTERMINATION);
    assert.equal(ended[0].winner, WINNER_USA);
    assert.equal(ended[0].survivalWave, 1);
    assert.equal(ended[0].survivalScore, ended[0].usaTotalPoints);
    assert.equal(ended[0].usaPPEarned, 0);
    assert.equal(messages.find(m => m.type === "match_ended")?.survivalScore, ended[0].survivalScore);
  } finally {
    match.dispose();
  }
});
