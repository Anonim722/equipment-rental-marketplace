# Equipment Rental Marketplace — Frontend

Маркетплейс оренди обладнання: каталог, сторінка обладнання, реєстрація та вхід.
Next.js 16, React 19, TypeScript, Tailwind CSS.

https://equipment-rental-marketplace-one.vercel.app

Backend: https://github.com/Demenlast/equipment-rental-marketplace-backend
(API вже розгорнуто, міграції та запуск бекенду — у його README)

## Запуск

```bash
npm install
```

Створіть `.env.local` у корені проєкту:

```dotenv
NEXT_PUBLIC_API_URL=https://demenlast-001-site1.dtempurl.com/api
```

```bash
npm run dev
```

Відкрийте http://localhost:3000

## Два кроки для перевірки

1. **Каталог** — /catalog показує 21 доступну позицію з фото, назвою та ціною; перемикач «Показати недоступні» показує всі 24.
   Картка відкриває сторінку з описом, а `/equipment/999` показує «Обладнання не знайдено».
2. **Авторизація** — зареєструйтеся на `/register` (пароль на кшталт `Test123!`).
   Після входу в шапці з'являються email і кнопка «Вийти».