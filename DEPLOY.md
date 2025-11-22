# 🚀 Инструкция по запуску на VPS с доменом

Этот проект состоит из **Frontend** (React) и **Backend** (Node.js + Telegram Bot). Всё работает через один сервер на порту 5000.

---

## 📋 Что вам понадобится

1. **VPS/VDS сервер** (Ubuntu 20.04/22.04 или Debian)
2. **Домен** (например, гражданскаяслужба.рф)
3. **Telegram Bot Token** и **Chat ID**
4. **SSH доступ** к серверу

---

## Шаг 1: Подготовка сервера

### 1.1 Подключитесь к серверу

```bash
ssh root@YOUR_SERVER_IP
```

Замените `YOUR_SERVER_IP` на IP вашего сервера.

### 1.2 Обновите систему

```bash
apt update && apt upgrade -y
```

### 1.3 Установите Node.js 18.x

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs
```

Проверьте установку:
```bash
node -v
npm -v
```

### 1.4 Установите PM2

PM2 — это менеджер процессов, который обеспечит работу сайта 24/7.

```bash
npm install -g pm2
```

### 1.5 Установите Nginx

Nginx будет проксировать запросы к Node.js и обеспечит работу с доменом.

```bash
apt install nginx -y
systemctl enable nginx
systemctl start nginx
```

---

## Шаг 2: Загрузка проекта на сервер

### 2.1 Создайте директорию для проекта

```bash
mkdir -p /var/www/ks-landing
cd /var/www/ks-landing
```

### 2.2 Загрузите файлы

**Вариант А: Через FileZilla/WinSCP**
- Подключитесь к серверу
- Загрузите ВСЕ файлы проекта в `/var/www/ks-landing`
- **НЕ загружайте**: `node_modules`, `.git`, `build`

**Вариант Б: Через Git (если используете)**
```bash
git clone YOUR_REPOSITORY_URL .
```

### 2.3 Установите зависимости

```bash
cd /var/www/ks-landing
npm install
```

---

## Шаг 3: Настройка переменных окружения

### 3.1 Создайте файл .env

```bash
nano .env
```

### 3.2 Вставьте настройки

```env
BOT_TOKEN=ваш_токен_telegram_бота
CHAT_ID=ваш_chat_id
PORT=5000
NODE_ENV=production
```

**Как получить BOT_TOKEN и CHAT_ID:**
1. Создайте бота через [@BotFather](https://t.me/BotFather) в Telegram
2. Получите токен
3. Чтобы узнать CHAT_ID:
   - Напишите боту `/start`
   - Зайдите на `https://api.telegram.org/botYOUR_BOT_TOKEN/getUpdates`
   - Найдите `"chat":{"id":ЧИСЛА}` - это ваш CHAT_ID

Сохраните файл: `Ctrl + O`, затем `Enter`, затем `Ctrl + X`

---

## Шаг 4: Сборка фронтенда

```bash
npm run build
```

Эта команда создаст папку `build` со статическими файлами React-приложения.

---

## Шаг 5: Запуск сервера через PM2

### 5.1 Запустите приложение

```bash
pm2 start server.js --name "ks-landing"
```

### 5.2 Настройте автозапуск при перезагрузке сервера

```bash
pm2 save
pm2 startup
```

Скопируйте и выполните команду, которую вывел PM2.

### 5.3 Полезные команды PM2

```bash
pm2 list              # Список процессов
pm2 logs ks-landing   # Просмотр логов
pm2 restart ks-landing # Перезапуск
pm2 stop ks-landing   # Остановка
pm2 delete ks-landing # Удаление процесса
```

---

## Шаг 6: Настройка Nginx и домена

### 6.1 Привяжите домен к серверу

В панели управления вашего регистратора доменов (например, REG.RU, Cloudflare):
1. Создайте **A-запись**: `@` → `YOUR_SERVER_IP`
2. Создайте **A-запись**: `www` → `YOUR_SERVER_IP`

Подождите 10-30 минут для распространения DNS.

### 6.2 Создайте конфиг Nginx

```bash
nano /etc/nginx/sites-available/ks-landing
```

Вставьте следующий конфиг (замените `ваш-домен.рф`):

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name ваш-домен.рф www.ваш-домен.рф;

    # Логи
    access_log /var/log/nginx/ks-landing_access.log;
    error_log /var/log/nginx/ks-landing_error.log;

    # Проксирование к Node.js
    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Кэширование статики
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        proxy_pass http://localhost:5000;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

Сохраните: `Ctrl + O`, `Enter`, `Ctrl + X`

### 6.3 Активируйте конфигурацию

```bash
ln -s /etc/nginx/sites-available/ks-landing /etc/nginx/sites-enabled/
nginx -t
```

Если всё ОК:
```bash
systemctl reload nginx
```

---

## Шаг 7: Установка SSL (HTTPS)

Для безопасности и улучшения SEO установите бесплатный SSL от Let's Encrypt.

```bash
apt install certbot python3-certbot-nginx -y
certbot --nginx -d ваш-домен.рф -d www.ваш-домен.рф
```

Следуйте инструкциям Certbot. Выберите "Redirect" для автоматического перенаправления HTTP → HTTPS.

Сертификат обновляется автоматич каждые 90 дней.

---

## ✅ Проверка работы

1. **Откройте домен в браузере**: `https://ваш-домен.рф`
2. **Проверьте форму**: заполните и отправьте заявку
3. **Проверьте Telegram бот**: сообщение должно прийти в чат
4. **Проверьте чат на сайте**: отправьте сообщение и получите ответ

---

## 🔄 Обновление сайта

Когда вы внесли изменения и хотите обновить сайт:

```bash
cd /var/www/ks-landing
git pull              # Если используете Git
npm install           # Обновить зависимости (если нужно)
npm run build        # Пересобрать фронтенд
pm2 restart ks-landing # Перезапустить сервер
```

---

## 🐛 Решение проблем

### Сайт не открывается

1. Проверьте статус PM2:
   ```bash
   pm2 list
   pm2 logs ks-landing
   ```

2. Проверьте статус Nginx:
   ```bash
   systemctl status nginx
   nginx -t
   ```

3. Проверьте порт 5000:
   ```bash
   netstat -tuln | grep 5000
   ```

### Telegram бот не работает

1. Проверьте `.env` файл:
   ```bash
   cat /var/www/ks-landing/.env
   ```

2. Проверьте логи:
   ```bash
   pm2 logs ks-landing --lines 100
   ```

3. Перезапустите:
   ```bash
   pm2 restart ks-landing
   ```

### Ошибка "502 Bad Gateway"

- Значит Nginx не может подключиться к Node.js
- Проверьте: `pm2 list` - сервер должен быть запущен
- Проверьте порт в `server.js` и в конфиге Nginx - должен быть 5000

---

## 📊 Мониторинг

### PM2 Monitoring

```bash
pm2 monit
```

### Просмотр логов Nginx

```bash
tail -f /var/log/nginx/ks-landing_access.log
tail -f /var/log/nginx/ks-landing_error.log
```

---

## 🔒 Безопасность

1. **Firewall (UFW)**:
   ```bash
   ufw allow 'Nginx Full'
   ufw allow OpenSSH
   ufw enable
   ```

2. **Обновляйте систему**:
   ```bash
   apt update && apt upgrade -y
   ```

3. **Не храните .env в Git** - добавьте в `.gitignore`

---

## 📞 Поддержка

Если возникли вопросы:
1. Проверьте логи: `pm2 logs ks-landing`
2. Проверьте статус: `pm2 status` и `systemctl status nginx`
3. Перезапустите всё: `pm2 restart ks-landing && systemctl reload nginx`

Готово! Ваш сайт работает на домене с HTTPS! 🎉
