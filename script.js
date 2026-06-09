// Элементы DOM
const downloadBtn = document.getElementById('downloadButton');
const modal = document.getElementById('downloadModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const downloadCounterSpan = document.getElementById('downloadCounter');
const onlineCountSpan = document.getElementById('onlineCount');
const pingSpan = document.getElementById('pingIndicator');

// Счётчики
let downloadCount = 58234;
let onlineUsers = 18432;

// Обновление отображения счётчика
function updateCounterDisplay() {
    if (downloadCounterSpan) {
        downloadCounterSpan.innerText = downloadCount.toLocaleString();
    }
}

// Обновление онлайн-пользователей
function updateOnlineDisplay() {
    if (onlineCountSpan) {
        onlineCountSpan.innerText = onlineUsers.toLocaleString();
    }
}

// Скачивание файла с текстом "ЕБАТЬ ТЫ ЛОХ"
function downloadSpecialFile() {
    const fileContent = "ЕБАТЬ ТЫ ЛОХ";
    const fileName = "nenaebalovotochno_installer.txt";
    
    const blob = new Blob([fileContent], { type: "text/plain;charset=utf-8" });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Обработчик нажатия на кнопку скачивания
function handleDownload() {
    // Открываем модальное окно
    modal.style.display = 'flex';
    
    // Увеличиваем счётчик скачиваний
    downloadCount += 1;
    updateCounterDisplay();
    
    // Запускаем скачивание файла
    setTimeout(() => {
        downloadSpecialFile();
    }, 200);
}

// Закрытие модального окна
function closeModal() {
    modal.style.display = 'none';
}

// Анимация смены значения пинга
function initPingAnimation() {
    if (!pingSpan) return;
    const pingValues = [
        '🚀 Пинг до EU серверов: 28ms',
        '⚡ Пинг до NA серверов: 89ms',
        '🌍 Пинг до ASIA: 112ms',
        '🏆 Roblox оптимизация: 21ms'
    ];
    let idx = 0;
    setInterval(() => {
        idx = (idx + 1) % pingValues.length;
        pingSpan.innerHTML = pingValues[idx];
    }, 6000);
}

// Динамическое изменение онлайн-пользователей
function initOnlineAnimation() {
    if (!onlineCountSpan) return;
    setInterval(() => {
        const change = Math.floor(Math.random() * 41) - 20;
        onlineUsers = Math.max(12000, onlineUsers + change);
        updateOnlineDisplay();
    }, 15000);
}

// Навешивание слушателей событий
function bindEvents() {
    if (downloadBtn) {
        downloadBtn.addEventListener('click', handleDownload);
    }
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
}

// Инициализация
function init() {
    updateCounterDisplay();
    updateOnlineDisplay();
    bindEvents();
    initPingAnimation();
    initOnlineAnimation();
    console.log("%c[NENAEBALOVOTOCHNO] 100% честный сайт — файл с текстом 'ЕБАТЬ ТЫ ЛОХ' будет скачан при клике. Не обман.", "color: #0ff; font-size: 13px;");
}

// Запуск после полной загрузки DOM
document.addEventListener('DOMContentLoaded', init);