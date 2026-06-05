# Postman / Newman Homework README

## Опис

Це домашнє завдання присвячене базовому API testing у Postman з використанням JavaScript test scripts, Chai assertions, collection variables, data-driven testing, async-запитів через `pm.sendRequest`, умовних переходів через `pm.execution.setNextRequest`, а також запуску колекцій через Newman.

У роботі використовується тренувальне API **JSONPlaceholder**. Важливо: це fake API, тому деякі операції лише симулюються. Наприклад, `POST /posts` повертає `201 Created` та `id = 101`, але насправді новий пост не зберігається. Тому наступний `GET /posts/101` поверне `404`.

Через це в колекції із завданнями **1–8** можуть падати тести, які перевіряють доступність новоствореного поста після створення. Це очікувана поведінка для JSONPlaceholder, а не помилка тестової логіки.

---

## Що було реалізовано

### Завдання 1 — Basic CRUD checks

Перевірено базові сценарії для `/posts`:

- статус відповіді `200` для GET-запиту;
- що тіло відповіді є масивом;
- що масив містить 100 елементів;
- що перший елемент має поля `id`, `userId`, `title`, `body`;
- створення поста через `POST /posts`;
- перевірка статусу `201 Created`;
- перевірка наявності `id` у відповіді;
- перевірка, що `title` збігається зі значенням із collection variable;
- видалення через `DELETE /posts/{id}`;
- перевірка, що DELETE повертає порожній об’єкт `{}`.

### Завдання 2 — Query params та headers

Реалізовано перевірки для запитів з query parameters та headers:

- статус `200`;
- відповідь не порожня;
- кожен елемент масиву має очікуваний `postId`;
- логування response headers у Postman Console;
- перевірка / дослідження `Content-Type`.

### Завдання 3 — Variables та chained requests

Реалізовано роботу зі змінними:

- генерація випадкового `userId` від 1 до 10;
- збереження значення у collection variable `randomUserId`;
- перевірка, що відповідь повертає користувача з відповідним `id`;
- збереження `createdPostId` після POST-запиту;
- використання збереженого `createdPostId` у наступному запиті.

Примітка: через особливості JSONPlaceholder реально створений пост не зберігається, тому перевірка GET для новоствореного `id = 101` може повертати `404`.

### Завдання 4 — Chai assertions та JSON Schema

Реалізовано приклади різних Chai assertions:

- `.equal()`;
- `.eql()`;
- `.have.property()`;
- `.include()`;
- `.match()`.

Також реалізовано JSON Schema validation для `/todos/1`:

- `type: "object"`;
- обов’язкові поля `userId`, `id`, `title`, `completed`;
- правильні типи `number`, `string`, `boolean`;
- `required`;
- `additionalProperties: false`.

### Завдання 5 — Data-driven testing

Реалізовано запуск запитів з data-файлом.

Data-файл містить дані для декількох ітерацій:

- `userId`;
- `expectedName`;
- `title`;
- `body`.

У тестах перевіряється:

- статус `200` для `GET /users/{{userId}}`;
- якщо `expectedName` є у data-файлі — ім’я у відповіді збігається з очікуваним;
- якщо `expectedName` відсутній — перевірка імені пропускається, а в Console виводиться log;
- статус `201` для `POST /posts`;
- `userId` у відповіді збігається зі значенням із data-файлу.

### Завдання 6 — Authorization

Перевірено сценарій з Bearer authorization, успадкованою від папки:

- статус `200`;
- досліджено, що повертає `pm.request.headers.get("Authorization")`;
- у поточному запуску header повернув значення `Bearer student-demo-token`.

### Завдання 7 — Conditional flow

Реалізовано умовний перехід через:

```js
pm.execution.setNextRequest("request name");
```

Логіка:

- якщо перший пост має `userId === 1`, запит `7.1b` пропускається;
- виконання переходить одразу до `7.1c`;
- працює тільки у Collection Runner або Newman, не при одиночному натисканні Send.

### Завдання 8 — Async tests та helper object `qa`

Реалізовано async-тест через `pm.sendRequest`:

- з основної відповіді береться `userId` поста;
- додатковим запитом виконується `GET /users/{userId}`;
- перевіряється статус `200`;
- перевіряється, що `user.id` збігається з `userId` поста;
- використовується `done()` для коректного завершення async-тесту.

Також використано helper object `qa`, визначений на рівні колекції:

- `qa.randomEmail()`;
- `qa.randomInt(min, max)`;
- `qa.logResponse(label, pm.response)`;
- додано приклад нового методу `qa.formatUser()`.

### Завдання 9 — Blog flow

Реалізовано end-to-end flow:

1. Отримати профіль автора.
2. Перевірити JSON Schema користувача.
3. Перевірити email.
4. Зберегти `blogUserId` та `blogUserName`.
5. Створити публікацію.
6. Перевірити `title`, `userId`, `id` у відповіді.
7. Зберегти `blogPostId`.
8. Перевірити доступність поста.
9. Додати коментар.
10. Перед коментуванням async-запитом перевірити, що автор існує.
11. Зберегти `blogCommentId`.
12. Оновити title поста через PATCH.
13. Перевірити, що `id` та `userId` не змінилися.
14. Виконати cleanup через DELETE.
15. Перевірити, що DELETE повертає `{}`.

Для JSONPlaceholder додано fallback-логіку: якщо створений `blogPostId` має значення більше 100, він замінюється на існуючий id, наприклад `1`, тому що JSONPlaceholder не зберігає реально створені пости.

---

## Data-файл

Для data-driven тестів використовується файл:

```text
users-data.csv
```

Приклад структури:

```csv
userId,expectedName,title,body
1,Leanne Graham,Test post for user 1,Body for user 1
2,Ervin Howell,Test post for user 2,Body for user 2
3,,Test post for user 3,Body for user 3
4,Patricia Lebsack,Test post for user 4,Body for user 4
```

У третьому рядку `expectedName` навмисно порожній, щоб перевірити умовну логіку: якщо очікуване ім’я відсутнє, тест імені пропускається.

---

## Запуск через Postman UI

### Запуск усієї колекції

1. Відкрити Postman.
2. Вибрати потрібну колекцію.
3. Натиснути **Run**.
4. У Collection Runner перевірити, що вибрані потрібні запити.
5. Натиснути **Run collection**.

### Запуск data-driven тестів через Postman UI

1. Відкрити Collection Runner.
2. Вибрати папку з data-driven тестами, наприклад:

```text
5. Data-driven тестування
```

3. У секції **Data** вибрати файл:

```text
users-data.csv
```

4. Переконатися, що Postman показує 4 ітерації.
5. Натиснути **Run**.

Важливо: якщо запустити всю колекцію з data-файлом, уся колекція буде виконана 4 рази — по одному разу для кожного рядка data-файлу.

---

## Запуск через Newman

### Перевірити встановлення Newman

```bash
newman --version
```

або, якщо Newman не встановлений глобально:

```bash
npx newman --version
```

### Запуск усієї колекції

```bash
newman run "collection.json"
```

або через `npx`:

```bash
npx newman run "collection.json"
```

### Запуск колекції з data-файлом

```bash
newman run "collection.json" -d "users-data.csv"
```

або:

```bash
npx newman run "collection.json" -d "users-data.csv"
```

Важливо: якщо запускати всю колекцію з data-файлом, Newman виконає всю колекцію стільки разів, скільки рядків у data-файлі. Якщо у файлі 4 рядки даних — буде 4 ітерації всієї колекції.

### Запуск тільки папки з data-driven тестами

```bash
newman run "collection.json" -d "users-data.csv" --folder "5. Data-driven тестування"
```

або:

```bash
npx newman run "collection.json" -d "users-data.csv" --folder "5. Data-driven тестування"
```

Назва папки у параметрі `--folder` має точно збігатися з назвою папки у Postman.

### Запуск з environment-файлом

Якщо змінні, наприклад `baseUrl` або `apiToken`, збережені в Environment, його потрібно експортувати з Postman і передати у Newman:

```bash
newman run "collection.json" -e "environment.json"
```

Разом з data-файлом:

```bash
newman run "collection.json" -e "environment.json" -d "users-data.csv"
```

Якщо змінні збережені як collection variables і вони експортувалися разом із колекцією, environment-файл може бути не потрібен.

---

## HTML Extra report

Для HTML-звіту використовується reporter:

```text
newman-reporter-htmlextra
```

### Встановлення

```bash
npm install -g newman-reporter-htmlextra
```

Якщо Newman також потрібно встановити глобально:

```bash
npm install -g newman
```

### Запуск з HTML Extra report

```bash
newman run "collection.json" -r htmlextra
```

### Запуск з data-файлом та HTML Extra report

```bash
newman run "collection.json" -d "users-data.csv" -r htmlextra
```

### Запуск конкретної папки з data-файлом та HTML Extra report

```bash
newman run "collection.json" -d "users-data.csv" --folder "5. Data-driven тестування" -r htmlextra
```

### Експорт HTML-звіту у конкретний файл

```bash
newman run "collection.json" -d "users-data.csv" -r htmlextra --reporter-htmlextra-export "report.html"
```

Після виконання команди HTML-звіт можна відкрити у браузері.

---

## Відомі особливості та очікувані падіння

### JSONPlaceholder не зберігає створені дані

JSONPlaceholder симулює створення ресурсів. Наприклад:

```http
POST /posts
```

може повернути:

```json
{
  "id": 101,
  "title": "...",
  "body": "...",
  "userId": 1
}
```

Але цей пост не буде реально збережений. Тому:

```http
GET /posts/101
```

поверне `404`.

Через це в колекції із завданнями 1–8 тести, які очікують доступність новоствореного поста, можуть падати. Це очікувано для тренувального API.

### Data-файл застосовується до всього Newman run

Якщо виконати:

```bash
newman run "collection.json" -d "users-data.csv"
```

то вся колекція буде виконана для кожного рядка data-файлу.

Якщо потрібно прогнати тільки data-driven завдання, краще запускати конкретну папку:

```bash
newman run "collection.json" -d "users-data.csv" --folder "5. Data-driven тестування"
```

### Шлях до data-файлу

Якщо Newman не бачить data-файл, змінні `{{userId}}`, `{{title}}`, `{{body}}` не підставляться. У такому випадку можуть виникати помилки:

- `404` для `GET /users/{{userId}}`;
- `500` для `POST /posts`;
- `JSONError` або `Unexpected token` у test-script.

Щоб уникнути цього, потрібно правильно вказати шлях до data-файлу:

```bash
newman run "collection.json" -d "/full/path/to/users-data.csv"
```

---

## Корисні команди

Запуск усієї колекції:

```bash
newman run "collection.json"
```

Запуск папки 5 з data-файлом:

```bash
newman run "collection.json" -d "users-data.csv" --folder "5. Data-driven тестування"
```

Запуск з HTML Extra report:

```bash
newman run "collection.json" -d "users-data.csv" --folder "5. Data-driven тестування" -r htmlextra --reporter-htmlextra-export "report.html"
```

Запуск з environment:

```bash
newman run "collection.json" -e "environment.json"
```

Запуск з environment, data-файлом і HTML report:

```bash
newman run "collection.json" -e "environment.json" -d "users-data.csv" -r htmlextra --reporter-htmlextra-export "report.html"
```
