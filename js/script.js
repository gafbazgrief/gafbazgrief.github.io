document.addEventListener('DOMContentLoaded', () => {
    const buyButton = document.getElementById('buyBtn');

    if (buyButton) {
        buyButton.addEventListener('click', () => {
            // Заглушка перед установкой реальной ссылки на платежную систему
            alert('Кнопка работает! Файлы структуры JS успешно подключены.');
        });
    }
});
