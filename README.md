# QA-Work

> 🎓 Учебный репозиторий группы **БИН-24-1**  
> Репозиторий для практики автоматизированного тестирования, работы с Git и написания качественных автотестов.

---

## 👥 Наша команда

| Аватар | Имя | Роль | GitHub |
| :---: | :--- | :---: | :--- |
| <img src="https://github.com/yurbas-art.png?size=50" width="50"> | Мельников Юрий | 👑 **Тимлид** | [@yurbas-art](https://github.com/yurbas-art) |
| <img src="https://github.com/SpaceDiverr.png?size=50" width="50"> | Горин Даниил | 💻 Разработчик | [@SpaceDiverr](https://github.com/SpaceDiverr) |
| <img src="https://github.com/appleonar.png?size=50" width="50"> | Пшенко Алёна | 💻 Разработчик | [@appleonar](https://github.com/appleonar) |
| <img src="https://github.com/anbyfox.png?size=50" width="50"> | Холодилин Константин | 💻 Разработчик | [@anbyfox](https://github.com/anbyfox) |
| <img src="https://github.com/chizuru-Ichin0se.png?size=50" width="50"> | Жуковец Даниил | 💻 Разработчик | [@chizuru-Ichin0se](https://github.com/chizuru-Ichin0se) |
| <img src="https://github.com/Sergey-Sergeev.png?size=50" width="50"> | Сергеев Сергей | 💻 Разработчик | [@Sergey-Sergeev](https://github.com/Sergey-Sergeev) |

---

## 🛠️ Используемые технологии

- **Playwright** – это open-source фреймворк от Microsoft для автоматизации end-to-end (E2E) тестирования веб-приложений.
- **JavaScript / TypeScript** – язык написания тестов.
- **Git & GitHub** – система контроля версий и хостинг кода.
- **Postman** - инструмент для разработки и тестирование API
---

## 📚 Практические работы

| Практика | Расположение | Краткое описание |
| :--- | :--- | :--- |
| **27.10 — DKS-ST** | `code/27.10`, `docs/27.10` | Риск-ориентированное тестирование сайта металлопроката: проверки каталога и форм заявок, адаптивности и кросс-браузерности на Playwright, нагрузочные сценарии на k6 и баг-репорты. |
| **03.11 — VL.ru** | `3.11`, `code/3.11`, `docs/3.11` | Тест-кейсы и E2E-проверки поиска, новостей, опроса, контактов, футера и других разделов сайта; проверка мобильной версии, страницы 404 и работы в разных браузерах. |
| **10.11 — Farpost** | `code/10.11` | Проверка главной страницы и поиск дефектов: дублирующиеся `id`, изображения без `alt` и блокировка входа CAPTCHA. |
| **10.11 — DNS Shop** | `code/10.11 practice` на `origin/Staging(SpaceDiverr)` | E2E-сценарии для главной страницы, раздела магазинов, футера и корзины. |
| **17.11 — CommitQuality** | `code/17.11`; дополнительные тест-кейсы — `origin/Staging(SpaceDiverr)` | Проверки авторизации и выхода, списка и добавления продуктов, фильтрации, сохранения даты и валидации цены. |
| **24.11 — Green Extrusion** | `code/24.11`, `code/POM-project`; расширенные проверки — `origin/release` | Page Object-проверки страниц компании и каталога, REST API WordPress и data-driven сценарии для страниц и карточек статей. |
| **Практики по сайтам ВШЭ и ИТМО** | `code/tests`, `code/hse.ru.js` | UI-проверки главных страниц, навигации и поиска, каталога образовательных программ, научного портала и студенческого раздела. |

---

## 📂 Структура проекта

- `code/` – исходный код автотестов и Page Object модели.
- `code/e2e/` – общая e2e-структура всего репозитория (`tests`, `pages`, `fixtures`).
- `docs/` – документация, чек-листы и тест-кейсы.

---

## 🚀 Релизная ветка

- Используем формат: `release/X.Y.Z`
- Теги релизов: `vX.Y.Z`
- Подробный процесс: [`docs/release-branch.md`](/docs/release-branch.md)

---
