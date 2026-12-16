# GA4 Analytics Lab

Шаблон сайта для ОП.03 «Информационные технологии»: с темы 5 на нём выполняются все практики по веб-аналитике.

- Презентация темы 5: https://algorthimization-course-vvodnoe.vercel.app/op03-informacionnye-tehnologii/lessons/05-vercel-google-tag/index.html
- Конспекты тем и файлы занятий: https://github.com/MaximBytecamp/funnel-project-template/tree/main/lectures

## Начало работы

1. Нажмите **Use this template → Create a new repository**, создайте собственную копию.
2. В VS Code выберите **Clone Repository**, клонируйте свою копию и откройте папку.
3. Для локального просмотра используйте Live Server в VS Code.
4. В Vercel импортируйте свой репозиторий. Framework Preset: **Other**, Root Directory: корень; Build Command: пусто (при необходимости Override), Output Directory: **.**.
5. После Deploy откройте постоянный Production URL.

## Структура

```text
index.html
about.html
contacts.html
css/style.css
js/script.js
README.md
```

Статический HTML/CSS/JavaScript: npm и сборка не нужны. Навигация работает на всех страницах.
Контактная форма проверяет поля в браузере, ничего не отправляет и не сохраняет.

## Установка аналитики

Google tag установлен на всех трёх страницах и отправляет события в GA4 веб-поток `G-40L4ZGWRZZ`.
После публикации откройте сайт и проверьте события в Realtime.

Чтобы включить устройство в DebugView, добавьте `?ga_debug` к URL сайта, например:

```text
https://YOUR-PROJECT.vercel.app/?ga_debug
```

Если вы открываете сайт через Tag Assistant Preview, его параметр `gtm_debug` тоже включает режим отладки GA4.
Режим отладки сохранится при переходах по страницам в этой вкладке и отключится после её закрытия.
В GA4 откройте Admin → DebugView и подождите несколько секунд, пока появятся события.

Не меняйте рабочий поток ByteCamp. Не публикуйте секреты, пароли или личные данные.
Measurement ID не является секретом; используйте только ID своего потока.

## UTM-проверка

Подставьте собственный Production URL:

```text
https://YOUR-PROJECT.vercel.app/?utm_source=telegram&utm_medium=social&utm_campaign=ga4_lab
```

Откройте ссылку в новом приватном окне: новая вкладка того же окна новую сессию GA4 не начинает.

