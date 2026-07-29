document.addEventListener('DOMContentLoaded', () => {
    const buyButton = document.getElementById('buyBtn');

    buyButton.addEventListener('click', () => {
        // Сюда мы вставим редирект на платежку или открытие формы
        alert('Кнопка работает! Здесь будет перенаправление на тестовую оплату в 1 рубль.');
    });
});
