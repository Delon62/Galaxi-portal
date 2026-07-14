require("dotenv/config");

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}. See README.md for setup instructions.`,
    );
  }
  return value;
}

const config = {
  token: required("DISCORD_BOT_TOKEN"),
  clientId: required("DISCORD_CLIENT_ID"),
  // Optional: set this during development for instant (guild-scoped) slash
  // command registration. Leave unset for global commands (production).
  guildId: process.env.DISCORD_GUILD_ID,
};

module.exports = { config };
