# ✅ Чек-лист запуска на VPS

## Перед запуском убедитесь:

- [ ] VPS/VDS сервер заказан (Ubuntu 20.04/22.04)
- [ ] Домен куплен и привязан к IP сервера (A-записи настроены)
- [ ] Есть SSH доступ к серверу
- [ ] Телеграм бот создан через @BotFather
- [ ] Получен BOT_TOKEN
- [ ] Получен CHAT_ID

## Быстрый старт (5 минут)

### 1. Подключение и установка ПО
```bash
ssh root@YOUR_IP
apt update && apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt-get install -y nodejs nginx
npm install -g pm2
```

### 2. Загрузка проекта
```bash
mkdir -p /var/www/ks-landing
cd /var/www/ks-landing
# Загрузите файлы через FileZilla или git clone
npm install
```

### 3. Настройка .env
```bash
nano .env
```
Вставьте:
```
BOT_TOKEN=ваш_токен
CHAT_ID=ваш_chat_id
PORT=5000
NODE_ENV=production
```

### 4. Сборка и запуск
```bash
npm run build
pm2 start server.js --name "ks-landing"
pm2 save
pm2 startup
```

### 5. Nginx конфиг
```bash
nano /etc/nginx/sites-available/ks-landing
```
(Скопируйте конфиг из DEPLOY.md)
```bash
ln -s /etc/nginx/sites-available/ks-landing /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx
```

### 6. SSL
```bash
apt install certbot python3-certbot-nginx -y
certbot --nginx -d ваш-домен.рф -d www.ваш-домен.рф
```

### 7. Firewall
```bash
ufw allow 'Nginx Full'
ufw allow OpenSSH
ufw enable
```

## Готово!
Откройте ваш домен в браузере и проверьте работу сайта.

## Важные команды

```bash
pm2 list                    # Статус сервера
pm2 logs ks-landing         # Логи
pm2 restart ks-landing      # Перезапуск
systemctl status nginx      # Статус Nginx
nginx -t                    # Проверка конфига
```

## Обновление сайта
```bash
cd /var/www/ks-landing
npm run build
pm2 restart ks-landing
```
