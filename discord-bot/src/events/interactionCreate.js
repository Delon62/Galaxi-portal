const { MessageFlags } = require("discord.js");
const { commandMap } = require("../commands");

const name = "interactionCreate";
const once = false;

async function execute(interaction) {
  if (!interaction.isChatInputCommand()) return;

  const command = commandMap.get(interaction.commandName);
  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error(`Error executing command ${interaction.commandName}:`, error);
    const payload = {
      content: "Something went wrong while running that command.",
      flags: MessageFlags.Ephemeral,
    };
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp(payload);
    } else {
      await interaction.reply(payload);
    }
  }
}

module.exports = { name, once, execute };
