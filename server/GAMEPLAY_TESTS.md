# Gameplay checks

Run these against a disposable test server with the same code and maps. Do not run
the harness against production. It creates development guests and sends gameplay commands.

```sh
cd server
npm ci
ALLOW_DEV_GUESTS=1 BIND_HOST=127.0.0.1 npm run dev
```

From another terminal in `server/`:

```sh
npm run test:smoke                     # human 1v1, online Survival, online bot 1v1
npm run test:smoke -- human_1v1         # human baseline only
npm run test:smoke -- survival          # online Survival only
npm run test:smoke -- bot_1v1           # online bot 1v1 only
```

The smoke client uses the actual WebSocket protocol. It loads into the match,
waits for the simulation heartbeat, sends a move, observes an authoritative
movement tick, halts the soldier with the DOWN order and checks that the
server accepts Fire At Will. The check does not imply a shot was fired or
that a Windows/Godot build was played. Smoke tests use a fresh server process
per run to avoid changing or inheriting someone else's lobby.

Optional `SERVER_URL=ws://127.0.0.1:3001` changes the port. Only a
loopback URL is accepted; if using a tunnel, forward only an authorized
private staging server and do not provide production credentials.
