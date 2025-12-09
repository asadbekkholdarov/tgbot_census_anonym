const TelegramBot = require('node-telegram-bot-api');

const token = '8382977730:AAHO5W9fOZ_QRrYy24caNLgYFrXo0oWDtwE';
const groupId = -1003235573391; // Guruh ID

const bot = new TelegramBot(token, { polling: true });

bot.on('message', (msg) => {
  const chatId = msg.chat.id;

  if (chatId !== groupId) {
    bot.sendMessage(groupId, `Anonim xabar:\n\n${msg.text}`);
  }
});

console.log('Server is running...'); // Shu satr server ishga tushganini bildiradi
