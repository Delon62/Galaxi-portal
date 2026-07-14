# Discord Join/Leave Logger

A modern Discord bot that posts styled banner-card embeds to a log channel whenever a member joins or leaves the server.

## Features

- `/set-log-channel` — pick the channel where logs are posted (requires "Manage Server").
- `/log-status` — view or clear the current log channel.
- Auto-generated banner image for every join/leave event (avatar, username, member count).
- Green "welcome" cards for joins, red "goodbye" cards for leaves.
- Settings are stored per-server in `data/settings.json` (created automatically).

## Setup

1. Create an application at https://discord.com/developers/applications, then add a Bot user.
2. Under **Bot**, enable the **Server Members Intent** (privileged intent) — required for join/leave events.
3. Copy `.env.example` to `.env` and fill in:
   - `DISCORD_BOT_TOKEN` — from the Bot page.
   - `DISCORD_CLIENT_ID` — the Application ID from the General Information page.
   - `DISCORD_GUILD_ID` — optional, your test server's ID, for instant command sync while developing.
4. Invite the bot to your server using an OAuth2 URL with the `bot` and `applications.commands` scopes, and at least the "Send Messages", "Embed Links", and "Attach Files" permissions.

## Run

```bash
npm install
npm run deploy-commands   # registers the slash commands
npm start                 # or: npm run dev (auto-restarts on changes)
```

## Hosting elsewhere

This is a plain Node.js project with no framework lock-in — copy the `discord-bot/` folder anywhere, run `npm install`, set the same environment variables, and run `npm start`. Keep the process running continuously (e.g. with `pm2`, a systemd service, or your host's process manager) since the bot needs a persistent connection to Discord.
