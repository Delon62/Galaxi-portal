const { EmbedBuilder, AttachmentBuilder } = require("discord.js");
const { getGuildSettings } = require("../storage/guildSettings");
const { createMemberCard } = require("../utils/card");

const name = "guildMemberRemove";
const once = false;

async function execute(member) {
  const settings = getGuildSettings(member.guild.id);
  if (!settings.logChannelId) return;

  const channel = member.guild.channels.cache.get(settings.logChannelId);
  if (!channel || !channel.isTextBased()) return;

  const avatarURL = member.user.displayAvatarURL({ extension: "png", size: 256 });
  const joinedAge = member.joinedTimestamp
    ? `<t:${Math.floor(member.joinedTimestamp / 1000)}:R>`
    : "Unknown";

  try {
    const cardBuffer = await createMemberCard("leave", {
      username: member.user.tag,
      avatarURL,
      memberCount: member.guild.memberCount,
    });
    const attachment = new AttachmentBuilder(cardBuffer, { name: "leave-card.png" });

    const embed = new EmbedBuilder()
      .setColor(0xf87171)
      .setImage("attachment://leave-card.png")
      .addFields(
        { name: "Member", value: `${member.user.tag}`, inline: true },
        { name: "Joined server", value: joinedAge, inline: true },
        { name: "Total members", value: `${member.guild.memberCount}`, inline: true },
      )
      .setTimestamp();

    await channel.send({ embeds: [embed], files: [attachment] });
  } catch (error) {
    console.error("Failed to send leave log:", error);
  }
}

module.exports = { name, once, execute };
