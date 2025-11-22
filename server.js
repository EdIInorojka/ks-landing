const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Telegram Bot Setup
const token = '7986478966:AAFIq5Wj8TKS-5Pc2HNTcUyvivTGEzZT2II'; // Moved from frontend
const bot = new TelegramBot(token, { polling: true });
const CHAT_ID = '714583166'; // Admin Chat ID

// State
let serverTime = null; // Store time from /time command
const messageSessionMap = new Map(); // Map Telegram Message ID -> Session ID
const sessionMessages = new Map(); // Map Session ID -> Array of messages

// Bot Listeners

bot.onText(/\/help/, (msg) => {
    const chatId = msg.chat.id;
    const helpText = `
🤖 *Команды бота:*

/time D H M S - Установить таймер (Дни Часы Минуты Секунды)
Пример: \`/time 1 12 30 00\` (1 день, 12 часов, 30 минут)

/help - Показать это сообщение
    `;
    bot.sendMessage(chatId, helpText, { parse_mode: 'Markdown' });
});

bot.onText(/\/time (.+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const resp = match[1]; // captured string

    // Regex for "D H M S" (numbers separated by spaces)
    const parts = resp.trim().split(/\s+/);

    if (parts.length === 4 && parts.every(p => !isNaN(p))) {
        // Format: "D:H:M:S"
        const formattedTime = parts.join(':');
        serverTime = formattedTime;

        bot.sendMessage(chatId, `✅ Таймер обновлен: ${parts[0]}д ${parts[1]}ч ${parts[2]}м ${parts[3]}с`);
        console.log(`Time updated to: ${formattedTime}`);
    } else {
        bot.sendMessage(chatId, '❌ Неверный формат. Используйте: `/time D H M S`\nПример: `/time 1 12 30 00`', { parse_mode: 'Markdown' });
    }
});

bot.on('message', (msg) => {
    const chatId = msg.chat.id;

    // Handle replies from Admin
    if (msg.reply_to_message) {
        const originalMsgId = msg.reply_to_message.message_id;
        const targetSessionId = messageSessionMap.get(originalMsgId);

        if (targetSessionId) {
            if (!sessionMessages.has(targetSessionId)) {
                sessionMessages.set(targetSessionId, []);
            }

            sessionMessages.get(targetSessionId).push({
                id: msg.message_id,
                text: msg.text,
                sender: 'bot',
                timestamp: Date.now()
            });
            console.log(`Routed reply to session ${targetSessionId}`);
        } else {
            console.log('Reply to unknown session message');
        }
    }
});

// API Endpoints

// Submit Contact Form
app.post('/api/contact', (req, res) => {
    const { name, phone, region, callTime, message } = req.body;

    const text = `
🔔 *Новая заявка!*
👤 *Имя:* ${name}
📞 *Телефон:* ${phone}
📍 *Регион:* ${region}
⏰ *Время:* ${callTime}
💬 *Сообщение:* ${message || 'Нет комментария'}
  `;

    bot.sendMessage(CHAT_ID, text, { parse_mode: 'Markdown' })
        .then(() => res.json({ success: true }))
        .catch((err) => {
            console.error(err);
            res.status(500).json({ success: false, error: err.message });
        });
});

// Send Chat Message
app.post('/api/chat/send', (req, res) => {
    const { text, sessionId } = req.body;

    const message = `
💬 *Чат на сайте*
🆔 \`${sessionId}\`
👤 *User:* ${text}
    `;

    bot.sendMessage(CHAT_ID, message, { parse_mode: 'Markdown' })
        .then((sentMsg) => {
            // Map the sent message ID to the session ID so we can route replies
            messageSessionMap.set(sentMsg.message_id, sessionId);
            res.json({ success: true });
        })
        .catch((err) => {
            console.error(err);
            res.status(500).json({ success: false, error: err.message });
        });
});

// Get Chat Updates
app.get('/api/chat/updates', (req, res) => {
    const { sessionId } = req.query;
    const updates = sessionMessages.get(sessionId) || [];
    res.json({ updates: updates, time: serverTime });
});

// Start Server
const path = require('path');

// Serve static files from the React app
app.use(express.static(path.join(__dirname, 'build')));

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
