# Test the online solo modes from Godot

1. Pull the same branch for the Godot project and Node server.
2. From the repository's `server` directory, install dependencies with
   `npm ci` if needed. In PowerShell, set `$env:BIND_HOST = '127.0.0.1'`,
   then run `npm run dev`. The default port is 3000.
3. Run the project in the Godot editor and choose **Survival - Online
   (Preview)** or **1v1 vs AI - Online**. The editor uses
   `ws://127.0.0.1:3000` for these modes. Installed builds default to Fly.
   Human Multiplayer still follows the lobby you choose.

For a different host or port, use `--server=ws://127.0.0.1:YOUR_PORT` or
put the WebSocket URL on its own line in a local, git-ignored
`dev_server.txt` next to `project.godot`. The command-line value takes
precedence. Remove a stale override to restore the default.

To play without database writes, set `$env:ALLOW_DEV_GUESTS = '1'` in the
Node PowerShell window before starting it, omit the Supabase and Discord
credentials, and put `on` in `dev_guest.txt` next to `project.godot`.
Remove that file to return to signed-in testing. A signed-in score test needs
the local server configured for the same Supabase project as the client;
after migration `037_survival_runs.sql`, completed signed-in Survival runs
write real scores to that database. No deploy is required.
