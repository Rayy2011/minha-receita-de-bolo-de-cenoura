// Timer para o bolo
let timerInterval;
let timeLeft = 35 * 60; // 35 minutos em segundos
const initialTime = timeLeft;

const timerDisplay = document.querySelector('.timer-display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

// Formatar tempo (MM:SS)
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Atualizar display do timer
function updateDisplay() {
    timerDisplay.textContent = formatTime(timeLeft);
}

// Iniciar o timer
startBtn.addEventListener('click', () => {
    if (timeLeft <= 0) return;
    
    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            playNotification();
            startBtn.disabled = false;
            pauseBtn.disabled = true;
        }
    }, 1000);
    
    startBtn.disabled = true;
    pauseBtn.disabled = false;
});

// Pausar o timer
pauseBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    startBtn.disabled = false;
    pauseBtn.disabled = true;
});

// Resetar o timer
resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    timeLeft = initialTime;
    updateDisplay();
    startBtn.disabled = false;
    pauseBtn.disabled = true;
});

// Notificação sonora quando o timer termina
function playNotification() {
    // Usar Web Audio API para gerar um som simples
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Configurar frequência e duração
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
    
    // Alerta também
    alert('⏰ Seu bolo está pronto!');
}

// Funcionalidade do checklist de ingredientes
const checkboxes = document.querySelectorAll('.ingredient-check');

checkboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const listItem = this.closest('li');
        if (this.checked) {
            listItem.style.opacity = '0.6';
            listItem.style.textDecoration = 'line-through';
        } else {
            listItem.style.opacity = '1';
            listItem.style.textDecoration = 'none';
        }
        
        // Salvar progresso no localStorage
        saveProgress();
    });
});

// Salvar progresso no localStorage
function saveProgress() {
    const checkedItems = Array.from(checkboxes)
        .map((checkbox, index) => ({
            index,
            checked: checkbox.checked
        }))
        .filter(item => item.checked);
    
    localStorage.setItem('receitaProgress', JSON.stringify(checkedItems));
}

// Carregar progresso do localStorage
function loadProgress() {
    const saved = localStorage.getItem('receitaProgress');
    if (saved) {
        const checkedItems = JSON.parse(saved);
        checkedItems.forEach(item => {
            if (checkboxes[item.index]) {
                checkboxes[item.index].checked = true;
                const listItem = checkboxes[item.index].closest('li');
                listItem.style.opacity = '0.6';
                listItem.style.textDecoration = 'line-through';
            }
        });
    }
}

// Carregar progresso quando a página carrega
window.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateDisplay();
    
    // Adicionar animação de entrada nos cards
    const cards = document.querySelectorAll('.card, .info-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.animation = `fadeInUp 0.6s ease forwards`;
        card.style.animationDelay = `${index * 0.1}s`;
    });
});

// Adicionar animação CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);