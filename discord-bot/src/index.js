const fs = require("node:fs");
const path = require("node:path");
const { Client, GatewayIntentBits, Collection } = require("discord.js");
const { config } = require("./config");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
  ],
});

client.commands = new Collection();
const { commands } = require("./commands");
for (const command of commands) {
  client.commands.set(command.data.name, command);
}

const eventsDir = path.join(__dirname, "events");
for (const file of fs.readdirSync(eventsDir).filter((f) => f.endsWith(".js"))) {
  const event = require(path.join(eventsDir, file));
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
}

client.on("error", (error) => console.error("Client error:", error));

// This bot is private to a single server. If it's ever added to another
// server, leave immediately instead of operating there.
if (config.guildId) {
  client.on("guildCreate", async (guild) => {
    if (guild.id !== config.guildId) {
      console.warn(`Joined unauthorized server "${guild.name}" (${guild.id}) — leaving.`);
      await guild.leave().catch((error) => console.error("Failed to leave guild:", error));
    }
  });
}

client.login(config.token);
