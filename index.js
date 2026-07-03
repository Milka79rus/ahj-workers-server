const Koa = require('koa');
const Router = require('koa-router');
const cors = require('@koa/cors');
const slow = require('koa-slow');
const { faker } = require('@faker-js/faker');

const app = new Koa();
const router = new Router();

// 1. Разрешаем CORS абсолютно для всех сайтов (включая будущий GitHub Pages)
app.use(cors());

// 2. Добавляем искусственную задержку в 3000 мс (3 секунды) для роута новостей
app.use(slow({
    url: /^\/api\/news$/i,
    delay: 3000
}));

// 3. Эндпоинт генерации новостей
router.get('/api/news', (ctx) => {
    const news = Array.from({ length: 3 }, () => ({
        id: faker.string.uuid(),
        title: faker.lorem.sentence({ min: 3, max: 6 }),
        date: new Date().toLocaleDateString('ru-RU'),
        image: faker.image.urlPicsumPhotos({ width: 100, height: 100 }),
        description: faker.lorem.paragraph(1)
    }));

    ctx.status = 200;
    ctx.body = { status: 'ok', data: news };
});

app.use(router.routes()).use(router.allowedMethods());


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Сервер новостей запущен на порту ${PORT}`);
});