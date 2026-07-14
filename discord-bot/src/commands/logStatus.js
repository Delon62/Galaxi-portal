const { SlashCommandBuilder, PermissionFlagsBits, EmbedBuilder } = require("discord.js");
const { getGuildSettings, clearLogChannel } = require("../storage/guildSettings");

const data = new SlashCommandBuilder()
  .setName("log-status")
  .setDescription("View or clear the current join/leave log channel")
  .addSubcommand((sub) => sub.setName("view").setDescription("Show the current log channel"))
  .addSubcommand((sub) => sub.setName("clear").setDescription("Disable join/leave logging"))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .setDMPermission(false);

async function execute(interaction) {
  const sub = interaction.options.getSubcommand();

  if (sub === "clear") {
    clearLogChannel(interaction.guildId);
    const embed = new EmbedBuilder()
      .setColor(0xf87171)
      .setTitle("Logging disabled")
      .setDescription("Join and leave logs will no longer be posted.")
      .setTimestamp();
    await interaction.reply({ embeds: [embed], ephemeral: true });
    return;
  }

  const settings = getGuildSettings(interaction.guildId);
  const embed = new EmbedBuilder()
    .setColor(0x60a5fa)
    .setTitle("Log status")
    .setDescription(
      settings.logChannelId
        ? `Currently logging to <#${settings.logChannelId}>.`
        : "No log channel is configured. Use `/set-log-channel` to set one.",
    )
    .setTimestamp();

  await interaction.reply({ embeds: [embed], ephemeral: true });
}

module.exports = { data, execute };
