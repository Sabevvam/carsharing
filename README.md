**ParkSharing** — Full Stack платформа на Next.js 13, React, Tailwind, Prisma, MongoDB та NextAuth.

**Основний функціонал:**

* Адаптивний дизайн та анімації (Tailwind).
* Авторизація (Google, Github, Email).
* Система бронювання, скасування та обраного.
* Створення об'єктів та завантаження фото (Cloudinary).
* Розширений пошук (карта, дати, фільтри).

**Встановлення та запуск:**

1. **Вимога:** Node.js 14.x.
2. Встановлення залежностей: `npm i`
3. Налаштування `.env` (URL бази даних, ключі Google/Github/NextAuth).
4. Налаштування БД: `npx prisma db push`
5. Запуск: `npm run dev`