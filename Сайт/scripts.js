// Ждём полной загрузки HTML-документа
document.addEventListener('DOMContentLoaded', function () {

    //  Переключение темы оформления 
    const themeBtn = document.getElementById('themeBtn'); // ищем кнопку для смены темы
    if (themeBtn)
    {
        // Проверяем, есть ли сохранённая тема в localStorage
        const savedTheme = localStorage.getItem('theme');

        // Если сохранённая тема — тёмная
        if (savedTheme === 'dark') {
            document.body.classList.add('dark'); // добавляем класс 'dark' для темной темы
            themeBtn.textContent = '☀️'; // меняем иконку на солнце
        } else
        {
            // Иначе — светлая тема
            document.body.classList.remove('dark'); // удаляем класс 'dark'
            themeBtn.textContent = '🌙'; // меняем иконку на луну
        }

        // Обработка клика по кнопке
        themeBtn.addEventListener('click', function ()
        {
            if (document.body.classList.contains('dark'))
            {
                // Если сейчас темная тема — переключаем на светлую
                document.body.classList.remove('dark');
                localStorage.setItem('theme', 'light'); // сохраняем в localStorage
                themeBtn.textContent = '🌙'; // меняем иконку
            } else {
                // Если сейчас светлая — переводим в тёмную
                document.body.classList.add('dark');
                localStorage.setItem('theme', 'dark'); // сохраняем
                themeBtn.textContent = '☀️'; // меняем иконку
            }
        });
    }

    //Модальное окно 
    const modal = document.getElementById('modal'); // само окно
    const openBtn = document.getElementById('openModal'); // кнопка для открытия
    const closeBtn = document.querySelector('.close'); // кнопка для закрытия внутри окна /// querySelector возвращает колекцию элементов

    if (openBtn && modal && closeBtn)
    {
        // при клике по кнопке открыть
        openBtn.addEventListener('click', function ()
        {
            modal.style.display = 'flex'; // показываем окно
        });

        // при клике по кнопке закрыть
        closeBtn.addEventListener('click', function ()
        {
            modal.style.display = 'none'; // скрываем окно
        });

        // при клике вне окна (на тёмном фоне)
        window.addEventListener('click', function (e) //addEventListener обработчик событий он видет если есть темная тема или нет если она есть он включат темную тему
        {
            if (e.target === modal) {
                modal.style.display = 'none'; // скрываем окно при клике вне контента
            }
        });
    }

});