Лабораторная работа №7: SQLite + Express + CRUD
Цель работы
Изучить основы работы с реляционными базами данных, выполнить CRUD-операции и интегрировать их с веб-фреймворком Express.
Задание
Создать базу данных SQLite и таблицу для сущности.
Написать функции для создания, чтения, обновления и удаления записей (CRUD).
Интегрировать эти функции в Express-маршруты.
Вариант 5. Тема «Фильмы» (рейтинг и жанр)
Сущность: movies
Поля: id, title, genre, rating (REAL), release_year.
Маршруты: GET /api/movies, POST, PUT, DELETE.
Логика:
?genre=action — фильтрует по жанру.
?minRating=7 — фильтрует по рейтингу.
Сортировка по rating DESC.
Ошибки: rating вне [0, 10] → HTTP 400.
Дополнительно: release_year — целое число; при GET возвращать топ-10 по рейтингу (поддержка лимита).
Стек технологий
Backend: Node.js, Express.js
База данных: SQLite3 (локальный файл movies.db)
Frontend: HTML5, Vanilla JavaScript (Fetch API)
Реализованный функционал
1. База данных (db.js)
При первом запуске автоматически создается файл movies.db.
Разворачивается таблица movies с проверками (CHECK): рейтинг строго от 0 до 10.
<img width="429" height="105" alt="Снимок экрана 2026-12-13 в 21 38 02" src="https://github.com/user-attachments/assets/b7b42f10-2227-4b2c-9c7d-0c4400b826f2" />

3. Бизнес-логика и валидация (movies.js)
CRUD: Полностью реализованы методы createMovie, getMovies, getMovieById, updateMovie, deleteMovie.
Валидация (validateMovie):
Проверка title и genre на непустые строки.
Проверка rating на соответствие диапазону [0, 10] (при ошибке возвращается 400 Bad Request).
Проверка release_year на целочисленный тип.
Динамические запросы: Формирование SQL-запроса с WHERE на лету в зависимости от переданных фильтров.
4. API и Маршрутизация
GET /api/movies — получение списка фильмов. Поддерживает query-параметры:
?genre=... (поиск по подстроке, без учета регистра)
?minRating=... (фильмы с рейтингом не ниже указанного)
?limit=10 (получение топ-10 фильмов по рейтингу)
POST /api/movies — добавление нового фильма (с валидацией).
PUT /api/movies/:id — частичное или полное обновление данных фильма.
DELETE /api/movies/:id — удаление фильма из БД.
<img width="662" height="108" alt="Снимок экрана 2026-12-13 в 21 39 37" src="https://github.com/user-attachments/assets/c540933f-43c2-4779-8a9d-91acd080bb7c" />

6. Веб-интерфейс (index.html)
Простая и понятная таблица для отображения фильмов.
Форма для добавления новых записей.
Блок фильтров (по жанру и минимальному рейтингу).
Кнопки действий (Редактировать/Удалить) для каждой строки.
Инструкция по запуску на компьютере
 <img width="441" height="108" alt="Снимок экрана 2026-12-13 в 21 36 22" src="https://github.com/user-attachments/assets/aeb5e81c-036e-484f-ab4d-0690073660ef" />
<img width="1221" height="795" alt="Снимок экрана 2026-11-06 в 14 04 22" src="https://github.com/user-attachments/assets/25ff0d24-91f5-4a01-861f-c9a1ccfda282" />
<img width="738" height="432" alt="Снимок экрана 2026-11-07 в 01 39 44" src="https://github.com/user-attachments/assets/0a42899f-2076-47b9-a227-6fbd73c12ca8" />
<img width="692" height="882" alt="Снимок экрана 2026-11-10 в 15 55 16" src="https://github.com/user-attachments/assets/7080cd97-e350-4b03-a45d-46278ba3a3f0" />
<img width="703" height="700" alt="Снимок экрана 2026-11-12 в 00 23 06" src="https://github.com/user-attachments/assets/db4893ba-608b-41f9-b814-f96174098140" />
<img width="1920" height="1080" alt="Снимок экрана 2026-11-15 в 22 58 09" src="https://github.com/user-attachments/assets/e3dbf6c6-0c24-4feb-a06f-72edc4956c09" />
<img width="1680" height="1050" alt="Снимок экрана 2026-11-15 в 22 58 09 (2)" src="https://github.com/user-attachments/assets/a94c9796-dc2a-4eed-9fad-7274e9c5bd22" />
<img width="411" height="275" alt="Снимок экрана 2026-11-19 в 23 43 43" src="https://github.com/user-attachments/assets/9977fc48-1b0f-4f39-bc4d-cecf5a67af89" />
<img width="1680" height="1050" alt="Снимок экрана 2026-11-20 в 00 38 15" src="https://github.com/user-attachments/assets/8674fa4f-3023-4209-88dc-fc419a6b8279" />
<img width="317" height="168" alt="Снимок экрана 2026-11-28 в 11 04 54" src="https://github.com/user-attachments/assets/bea49cb7-4db0-4f1c-a81b-eee1c0d0a9dd" />
<img width="915" height="264" alt="Снимок экрана 2026-12-04 в 01 23 10" src="https://github.com/user-attachments/assets/d63d93db-8c91-445d-a1cd-ba525d0369eb" />
<img width="1680" height="1050" alt="Снимок экрана 2026-12-08 в 20 35 51" src="https://github.com/user-attachments/assets/8a496fc3-c1d6-46e2-9d10-93e7fab1da8f" />
<img width="1460" height="998" alt="Снимок экрана 2026-12-08 в 20 58 05" src="https://github.com/user-attachments/assets/26c5963e-7f3d-4030-bf8c-086849159c3a" />
<img width="1153" height="709" alt="Снимок экрана 2026-12-13 в 21 30 20" src="https://github.com/user-attachments/assets/ffab02fb-f4c7-4d1f-8dd4-462f52a011e7" />

Требования
Установленный Node.js (версии 14 или выше).
Установленный npm (идет в комплекте с Node.js).
Шаги установки и запуска
1. Скачайте проект
Склонируйте репозиторий или скачайте архив с файлами и распакуйте его в любую папку.
2. Откройте терминал
Перейдите в папку с проектом с помощью команды:
bash
cd путь/к/папке/проекта
3. Установите зависимости
Выполните команду для установки Express и SQLite3 (они прописаны в package.json):
bash
npm install
(Примечание: при установке sqlite3 может происходить сборка нативных модулей, это нормальный процесс, он может занять пару минут).
4. Запустите сервер
Запустите приложение с помощью скрипта из package.json:
bash
npm start
В консоли должно появиться сообщение: SQLite подключена (movies.db) и Сервер запущен на порту ...
5. Откройте веб-интерфейс
Откройте файл index.html в любом современном браузере (Chrome, Firefox, Edge).
(Если server.js настроен на раздачу статики через express.static, то интерфейс будет доступен по адресу http://localhost:3000 или тому порту, который указан в вашем server.js).
