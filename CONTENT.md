# Как добавлять контент

Сайт статический (HTML/CSS/JS), без сервера. Весь контент лежит в папке `content/`.

## Статья

Статья — это три файла Markdown с одинаковым именем и одна запись в списке.

- `content/articles/ru/<id>.md`, `content/articles/uz/<id>.md`, `content/articles/en/<id>.md`
- Если перевода ещё нет, сайт покажет русскую версию.
- В начале файла не нужен заголовок H1: заголовок берётся из списка.
- Markdown: `## заголовок`, `**жирный**`, `*курсив*`, `- список`, `1. нумерованный список`, `> цитата`, таблицы через `|`.

Запись добавляется в начало `content/articles.json`:

```json
{
  "id": "bar-chart",
  "category": "Writing",
  "date": "2026-12-01",
  "readTime": 5,
  "file": "bar-chart.md",
  "title":   { "ru": "Как писать Bar chart", "uz": "Bar chart qanday yoziladi", "en": "How to write a bar chart answer" },
  "excerpt": { "ru": "Короткое описание.", "uz": "Qisqa tavsif.", "en": "A short summary." }
}
```

Категории: `Writing`, `Reading`, `Listening`, `Speaking`.

## Тест

Тест — это файл `content/tests/<id>.json` и запись в `content/tests.json`. Образцы лежат в `content/tests/`.

Типы групп вопросов:

| Тип | Что это | Поле `answer` |
| --- | --- | --- |
| `tfng` | True / False / Not Given | `"TRUE"`, `"FALSE"`, `"NOT GIVEN"` |
| `ynng` | Yes / No / Not Given | `"YES"`, `"NO"`, `"NOT GIVEN"` |
| `mcq` | Выбор из вариантов (`options` у вопроса) | буква: `"B"` |
| `gap` | Пропуск `____` в тексте вопроса | слово или список допустимых: `["six", "6"]` |
| `match` | Выбор из общего списка (`options` у группы) | текст варианта |

Поля `description` (в `tests.json`) и `instructions` задаются на трёх языках: `{ "ru": "...", "uz": "...", "en": "..." }`. Тексты и задания тестов — только на английском и только оригинальные.

## Где менять

Основной сайт лежит в корне репозитория. Каждый вариант дизайна в `variants/` — самостоятельная копия со своей папкой `content/`. Новый контент добавляйте в корень; в вариант — только если смотрите его с новыми статьями.
