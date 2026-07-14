const { createCanvas, loadImage, GlobalFonts } = require("@napi-rs/canvas");

const THEMES = {
  join: {
    gradientFrom: "#0f2027",
    gradientVia: "#203a43",
    gradientTo: "#2c5364",
    accent: "#4ade80",
    label: "WELCOME",
  },
  leave: {
    gradientFrom: "#3a0d0d",
    gradientVia: "#4a1414",
    gradientTo: "#1a0a0a",
    accent: "#f87171",
    label: "GOODBYE",
  },
};

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

/**
 * Generates a modern banner card announcing a member join or leave.
 * @param {"join" | "leave"} type
 * @param {{ username: string, avatarURL: string, memberCount: number }} data
 * @returns {Promise<Buffer>} PNG image buffer
 */
async function createMemberCard(type, { username, avatarURL, memberCount }) {
  const theme = THEMES[type];
  const width = 1000;
  const height = 340;

  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext("2d");

  // Background gradient
  const bgGradient = ctx.createLinearGradient(0, 0, width, height);
  bgGradient.addColorStop(0, theme.gradientFrom);
  bgGradient.addColorStop(0.5, theme.gradientVia);
  bgGradient.addColorStop(1, theme.gradientTo);
  ctx.fillStyle = bgGradient;
  roundRect(ctx, 0, 0, width, height, 28);
  ctx.fill();

  // Subtle diagonal accent stripes
  ctx.save();
  roundRect(ctx, 0, 0, width, height, 28);
  ctx.clip();
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = "#ffffff";
  for (let i = -height; i < width; i += 90) {
    ctx.beginPath();
    ctx.moveTo(i, height);
    ctx.lineTo(i + 60, height);
    ctx.lineTo(i + 60 + height, 0);
    ctx.lineTo(i + height, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  // Border glow
  ctx.save();
  roundRect(ctx, 4, 4, width - 8, height - 8, 24);
  ctx.strokeStyle = theme.accent;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Avatar
  const avatarSize = 190;
  const avatarX = 75;
  const avatarY = height / 2 - avatarSize / 2;

  try {
    const avatarImage = await loadImage(avatarURL);
    ctx.save();
    ctx.beginPath();
    ctx.arc(
      avatarX + avatarSize / 2,
      avatarY + avatarSize / 2,
      avatarSize / 2,
      0,
      Math.PI * 2,
    );
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatarImage, avatarX, avatarY, avatarSize, avatarSize);
    ctx.restore();
  } catch {
    // Fallback: solid circle if avatar fails to load
    ctx.fillStyle = theme.accent;
    ctx.beginPath();
    ctx.arc(
      avatarX + avatarSize / 2,
      avatarY + avatarSize / 2,
      avatarSize / 2,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  // Avatar ring
  ctx.beginPath();
  ctx.arc(
    avatarX + avatarSize / 2,
    avatarY + avatarSize / 2,
    avatarSize / 2 + 6,
    0,
    Math.PI * 2,
  );
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 5;
  ctx.stroke();

  // Label pill
  const textX = avatarX + avatarSize + 55;
  ctx.font = "700 26px sans-serif";
  ctx.fillStyle = theme.accent;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(theme.label, textX, 110);

  // Username
  ctx.font = "700 52px sans-serif";
  ctx.fillStyle = "#ffffff";
  let displayName = username;
  const maxWidth = width - textX - 60;
  while (ctx.measureText(displayName).width > maxWidth && displayName.length > 3) {
    displayName = displayName.slice(0, -1);
  }
  if (displayName !== username) displayName += "...";
  ctx.fillText(displayName, textX, 170);

  // Subtitle
  ctx.font = "400 28px sans-serif";
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fillText(
    type === "join" ? "just joined the server" : "has left the server",
    textX,
    212,
  );

  // Member count footer
  ctx.font = "600 24px sans-serif";
  ctx.fillStyle = theme.accent;
  ctx.fillText(`MEMBER #${memberCount}`, textX, 265);

  return canvas.encode("png");
}

module.exports = { createMemberCard, THEMES };
