// Исследовательская работа: Творческий путь Бетховена
// Автор: Зайцев Алексей, 8В класс, МБОУ ЦО №6
// Учитель: Климова Ольга Александровна

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Плавный скролл для навигации
    const links = document.querySelectorAll('#table-of-contents a');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. Эффект печатной машинки для цитаты в Главе 2
    const quoteElement = document.querySelector('.interactive-quote span');
    if (quoteElement) {
        const originalText = quoteElement.innerText;
        quoteElement.innerText = '';
        let i = 0;
        function typeWriter() {
            if (i < originalText.length) {
                quoteElement.innerHTML += originalText.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        setTimeout(typeWriter, 800);
    }
    
    // 3. Вывод информации об авторе в консоль
    console.log("========================================");
    console.log("Исследовательская работа: Творческий путь Бетховена");
    console.log("Автор: Зайцев Алексей, ученик 8В класса МБОУ ЦО №6");
    console.log("Учитель: Климова Ольга Александровна");
    console.log("========================================");
    console.log("🎵 Для просмотра видео нажмите на кнопки «Смотреть видео на Rutube».");
});