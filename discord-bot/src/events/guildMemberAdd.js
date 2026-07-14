const { EmbedBuilder, AttachmentBuilder } = require("discord.js");
const { getGuildSettings } = require("../storage/guildSettings");
const { createMemberCard } = require("../utils/card");

const name = "guildMemberAdd";
const once = false;

async function execute(member) {
  const settings = getGuildSettings(member.guild.id);
  if (!settings.logChannelId) return;

  const channel = member.guild.channels.cache.get(settings.logChannelId);
  if (!channel || !channel.isTextBased()) return;

  const avatarURL = member.user.displayAvatarURL({ extension: "png", size: 256 });
  const accountAge = `<t:${Math.floor(member.user.createdTimestamp / 1000)}:R>`;

  try {
    const cardBuffer = await createMemberCard("join", {
      username: member.user.tag,
      avatarURL,
      memberCount: member.guild.memberCount,
    });
    const attachment = new AttachmentBuilder(cardBuffer, { name: "join-card.png" });

    const embed = new EmbedBuilder()
      .setColor(0x4ade80)
      .setImage("attachment://join-card.png")
      .addFields(
        { name: "Member", value: `${member}`, inline: true },
        { name: "Account created", value: accountAge, inline: true },
        { name: "Total members", value: `${member.guild.memberCount}`, inline: true },
      )
      .setTimestamp();

    await channel.send({ embeds: [embed], files: [attachment] });
  } catch (error) {
    console.error("Failed to send join log:", error);
  }
}

module.exports = { name, once, execute };
