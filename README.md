# FinanceFlow — SPA для учета личных финансов

Готовый учебный проект на **Vue 3 + Vite + TypeScript**.

## Что реализовано

- Vue Router для маршрутизации между страницами
- Pinia store для бизнес-данных приложения
- Дополнительный store **без Pinia** через composable `useUiStore`
- Axios с кастомным adapter для имитации API
- Работа с localStorage вместо backend
- Страницы: дашборд, транзакции, бюджеты, отчеты, настройки
- Темная и светлая тема
- CRUD для транзакций и сохранение бюджетов

## Структура

```bash
src/
  assets/
  components/
  composables/
  router/
  services/
  stores/
  types/
  utils/
  views/
```

## Установка

```bash
npm install
npm run dev
```

## Сборка

```bash
npm run build
```

## Где выполнен store без Pinia

`src/composables/useUiStore.ts`

Он отвечает за:
- заголовок страницы
- состояние сайдбара
- toast-уведомления
