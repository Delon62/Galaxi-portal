const { REST, Routes } = require("discord.js");
const { config } = require("./config");
const { commands } = require("./commands");

const body = commands.map((command) => command.data.toJSON());
const rest = new REST().setToken(config.token);

(async () => {
  try {
    const route = config.guildId
      ? Routes.applicationGuildCommands(config.clientId, config.guildId)
      : Routes.applicationCommands(config.clientId);

    console.log(
      config.guildId
        ? `Registering ${body.length} guild command(s) for instant availability...`
        : `Registering ${body.length} global command(s) (may take up to 1 hour to propagate)...`,
    );

    await rest.put(route, { body });
    console.log("Slash commands registered successfully.");

    // If we're scoping commands to a single guild, make sure no duplicate
    // global commands are left over from a previous deployment.
    if (config.guildId) {
      await rest.put(Routes.applicationCommands(config.clientId), { body: [] });
      console.log("Cleared global commands (guild-only mode).");
    }
  } catch (error) {
    console.error("Failed to register slash commands:", error);
    process.exit(1);
  }
})();
