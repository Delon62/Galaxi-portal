const setLogChannel = require("./setLogChannel");
const logStatus = require("./logStatus");

const commands = [setLogChannel, logStatus];

const commandMap = new Map(commands.map((command) => [command.data.name, command]));

module.exports = { commands, commandMap };
