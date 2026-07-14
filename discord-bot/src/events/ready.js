const { ActivityType } = require("discord.js");

const name = "clientReady";
const once = true;

function execute(client) {
  console.log(`Logged in as ${client.user.tag}`);
  console.log(`Serving ${client.guilds.cache.size} server(s)`);
  for (const guild of client.guilds.cache.values()) {
    console.log(`  - ${guild.name} (${guild.id})`);
  }

  client.user.setPresence({
    activities: [{ name: "who comes and goes", type: ActivityType.Watching }],
    status: "online",
  });
}

module.exports = { name, once, execute };
