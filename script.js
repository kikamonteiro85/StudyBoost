document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');

    const botReplies = {
        "ola": "Olá! Pronto para dominar a matéria hoje? O que queres estudar?",
        "resumo": "Claro! Envia-me o texto ou PDF e eu faço um resumo em segundos.",
        "quiz": "Vamos a isso! Queres um quiz sobre qual disciplina?",
        "ajuda": "Eu posso explicar conceitos, resumir textos e criar questões de treino.",
        "default": "Interessante! Podes dar-me mais detalhes sobre isso para eu te ajudar melhor?"
    };

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender);
        msgDiv.innerHTML = `<div class="message-content">${text}</div>`;
        chatMessages.appendChild(msgDiv);
        scrollToBottom();
    }

    function getBotResponse(input) {
        const text = input.toLowerCase();
        setTimeout(() => {
            if (text.includes("ola") || text.includes("olá")) addMessage(botReplies.ola, 'bot');
            else if (text.includes("resum")) addMessage(botReplies.resumo, 'bot');
            else if (text.includes("quiz")) addMessage(botReplies.quiz, 'bot');
            else if (text.includes("ajuda")) addMessage(botReplies.ajuda, 'bot');
            else addMessage(botReplies.default, 'bot');
        }, 1000);
    }

    function handleSend() {
        const msg = userInput.value.trim();
        if (msg) {
            addMessage(msg, 'user');
            userInput.value = '';
            getBotResponse(msg);
        }
    }

    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // Menu Interativo
    document.querySelectorAll('.menu-item').forEach(item => {
        item.addEventListener('click', () => {
            document.querySelectorAll('.menu-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            addMessage(`Abriste a ferramenta: ${item.innerText}`, 'bot');
        });
    });
});