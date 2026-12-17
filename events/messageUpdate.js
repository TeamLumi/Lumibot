const { moderateMessage } = require("../helpers/moderateMessage.js");

module.exports = {
	name: "messageUpdate",

	/**
	 * @param {import('discord.js').Message | import('discord.js').PartialMessage} oldMessage
	 * @param {import('discord.js').Message | import('discord.js').PartialMessage} message
	 */
	async execute(oldMessage, message) {
		// Save the old content before fetching, which can update the message cache.
		const oldContent = oldMessage.partial ? null : oldMessage.content;

		try {
			if (message.partial) message = await message.fetch();

			// Embed and pin updates also emit this event; only assess content edits.
			if (oldContent === message.content) return;
			if (!message.guild || !message.author) return;

			// Uncached messages may also have an uncached author membership.
			// Moderation needs their roles and permissions to apply exemptions.
			if (!message.member) {
				await message.guild.members.fetch(message.author.id);
			}

			await moderateMessage(message);
		} catch (error) {
			console.error("Failed to moderate edited message:", error);
		}
	},
};
