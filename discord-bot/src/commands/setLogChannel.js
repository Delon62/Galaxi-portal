const {
  SlashCommandBuilder,
  PermissionFlagsBits,
  ChannelType,
  EmbedBuilder,
} = require("discord.js");
const { setLogChannel } = require("../storage/guildSettings");

const data = new SlashCommandBuilder()
  .setName("set-log-channel")
  .setDescription("Set the channel where join and leave logs are posted")
  .addChannelOption((option) =>
    option
      .setName("channel")
      .setDescription("The text channel to post logs in")
      .addChannelTypes(ChannelType.GuildText)
      .setRequired(true),
  )
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
  .setDMPermission(false);

async function execute(interaction) {
  const channel = interaction.options.getChannel("channel");
  setLogChannel(interaction.guildId, channel.id);

  const embed = new EmbedBuilder()
    .setColor(0x4ade80)
    .setTitle("Log channel updated")
    .setDescription(`Join and leave events will now be posted in ${channel}.`)
    .setTimestamp();

  await interaction.reply({ embeds: [embed], ephemeral: true });
}

module.exports = { data, execute };
