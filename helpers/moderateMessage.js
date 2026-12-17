const { containsSpam, handleSpam } = require("../events/spamUtils.js");
const {
	containsEmulator,
	handleEmulator,
} = require("../events/emulatorUtils.js");

/** Apply content moderation and report whether the message was handled. */
async function moderateMessage(message) {
	if (await containsSpam(message)) {
		await handleSpam(message);
		return true;
	}

	if (await containsEmulator(message)) {
		await handleEmulator(message);
		return true;
	}

	return false;
}

module.exports = { moderateMessage };
