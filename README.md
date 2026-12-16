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

Контейнер Google Tag Manager `GTM-PCJ7FVM3` установлен на всех трёх страницах и настроен на GA4 веб-поток `G-40L4ZGWRZZ`.
Для отладки откройте Tag Assistant, нажмите **Preview** и подключите production URL сайта.
После подключения откройте GA4 → Admin → DebugView и пройдите по страницам сайта.

Кнопка «Посмотреть программу» отправляет событие `cta_click` в `dataLayer` с параметрами `button_name` и `page_section`. Чтобы событие поступало в GA4, в GTM создайте триггер **Custom Event** с именем `cta_click` и тег **Google Analytics: GA4 Event** с именем события `cta_click`, привязанный к этому триггеру. Передайте параметры `button_name` и `page_section` через переменные уровня данных с такими же именами.

Не меняйте рабочий поток ByteCamp. Не публикуйте секреты, пароли или личные данные.
Measurement ID не является секретом; используйте только ID своего потока.

## UTM-проверка

Подставьте собственный Production URL:

```text
https://YOUR-PROJECT.vercel.app/?utm_source=telegram&utm_medium=social&utm_campaign=ga4_lab
```

Откройте ссылку в новом приватном окне: новая вкладка того же окна новую сессию GA4 не начинает.

