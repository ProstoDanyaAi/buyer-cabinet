# Кабинет покупателя (тестовое задание)

Прототип личного кабинета покупателя торговой компании: статусы обработки заявки, сопоставление позиций с предложениями поставщиков, промежуточный итог и скачивание счёта в PDF.

## Демо

- **Приложение:** https://prostodanyaai.github.io/buyer-cabinet/
- **Основной сценарий (9/10):** https://prostodanyaai.github.io/buyer-cabinet/?scenario=sourcing_partial

Переключение состояний: параметр `?scenario=` (`sourcing_partial`, `proposal_review`, `awaiting_payment`, `paid`, `just_received`) или селект на странице.

## Репозиторий

- **GitHub:** https://github.com/ProstoDanyaAi/buyer-cabinet

## Стек

| Слой | Технология | Зачем |
|------|------------|--------|
| UI | Next.js 16 (App Router), React 19 | SSR, масштабируемая структура, типичный production fullstack |
| Дизайн | shadcn/ui (base-nova), Tailwind CSS v4 | Аккуратный «классический» UI, тёмная тема по умолчанию |
| Данные | `data/order.json` из материалов задания + сценарии по `?scenario=` | Прототип без бэкенда, легко заменить на API |
| Тесты | Vitest, Testing Library | Покрытие расчётов, статусов и пользовательских действий |
| CI | GitHub Actions | lint, typecheck, test, build |
| Контейнер | Docker (standalone Next.js) | Соответствие DevOps-ожиданиям вакансии |

Разработка велась с использованием AI (Cursor) с ручной проработкой сценария, статусов и структуры кода.

## Локальный запуск

Требования: Node.js 22+, pnpm 9+.

```bash
git clone https://github.com/ProstoDanyaAi/buyer-cabinet.git
cd buyer-cabinet
pnpm install
pnpm dev
```

Откройте http://localhost:3000

### Команды

```bash
pnpm dev          # разработка
pnpm build        # production-сборка
pnpm start        # запуск собранного приложения
pnpm test         # unit/integration тесты
pnpm typecheck    # TypeScript
pnpm lint         # ESLint
```

### Docker

```bash
docker build -t buyer-cabinet .
docker run --rm -p 3000:3000 buyer-cabinet
```

## Публикация (GitHub Pages)

Статический экспорт Next.js, ветка `gh-pages`:

```bash
pnpm install
pnpm run build:pages
pnpm dlx gh-pages -d out
```

В настройках репозитория: **Pages → Source → Deploy from branch → `gh-pages` / root**.

Альтернатива — Vercel/Netlify с `pnpm build` (без `GITHUB_PAGES` и `NEXT_PUBLIC_BASE_PATH`).

## Сценарий и статусы

### Два независимых процесса

1. **Обработка заявки** — внутренняя работа компании: приём → проверка → подбор у поставщиков → КП → согласование → отгрузка.
2. **Оплата** — отдельная цепочка: не требуется → счёт формируется → ожидает оплаты → оплачено.

Покупатель видит оба трека параллельно: можно быть на этапе «подбор» при уже выставленном счёте по согласованной части (в прототипе сценарии показывают разные комбинации).

### Действия покупателя

- `confirm_proposal` — нужно согласовать КП.
- `pay_invoice` — нужно оплатить счёт.

### Учебные данные

- Заявка **№ 853933** (`data/order.json`), 10 позиций канализационной номенклатуры: **9 подобраны**, **1 в подборе** (тройник DN160/110 45°).
- Плательщик: **ООО Учебный покупатель** (вымышленные реквизиты из материалов).
- Промежуточный итог по оценённым строкам: **131 786 ₽** (`totalKopecks: 13178600`, проверка в `lib/request/calculations.test.ts`).
- Счёт: **DEMO-853933**, файл **`public/invoices/invoice-demo.pdf`** из `materials.zip`.

## Структура проекта

```
app/                    # Next.js routes
components/request/     # экран заявки (композиция UI)
components/ui/          # shadcn
lib/domain/             # типы, этапы статусов
data/                   # order.json, positions.csv (материалы задания)
lib/data/               # маппинг order.json и демо-сценарии
lib/request/            # расчёты, счёт, разбор query
public/invoices/        # PDF-счёт для скачивания
```

## Ограничения прототипа

- Нет авторизации и персональных ссылок; все данные публичные mock.
- Нет интеграции с ERP/CRM; смена статуса только через демо-сценарии.
- PDF — учебный файл в `public/invoices/`.

## Предлагаемая серверная архитектура (не реализована)

| Компонент | Назначение |
|-----------|------------|
| API Gateway + JWT/ magic link | Доступ покупателя только к своим заявкам |
| Сервис заявок | CRUD заявок, строк, статусы обработки |
| Сервис подбора | Связь строк заявки с предложениями поставщиков |
| Billing | Генерация PDF счёта, статусы оплаты, webhooks банка |
| Object storage | Хранение PDF, версионность |
| PostgreSQL | Транзакционные данные, аудит смены статусов |
| Redis + worker | Уведомления (email/Telegram), LLM-агенты для автоподбора |

REST: `GET /buyer/requests/:id`, `GET /buyer/requests/:id/invoice.pdf`, webhooks оплаты. Права: scope `buyer:request:read` на уровне токена.