
window.onload = function () {
    // Анимация корабликов
    const boats = document.getElementById('boats');

    if (boats) {
        for (let i = 0; i < 7; i++) {
            const boat = document.createElement('div');
            boat.className = 'pixel-boat';

            const scale = 0.6 + Math.random() * 0.6;
            boat.style.top = Math.random() * 85 + 5 + '%';
            boat.style.opacity = 0.45 + Math.random() * 0.4;
            boat.style.transform = `scale(${scale})`;

            boat.innerHTML = `
                <svg viewBox="0 0 42 32" width="42" height="32">
                    <rect x="19" y="2" width="2" height="23" fill="#2d5a8c"/>
                    <rect x="21" y="4" width="13" height="17" fill="#ffffff"/>
                    <rect x="7" y="9" width="12" height="12" fill="#f0f8ff"/>
                    <rect x="21" y="0" width="5" height="3" fill="#ff6666"/>
                    <rect x="5" y="24" width="33" height="4" fill="#4a7bab"/>
                    <rect x="9" y="28" width="25" height="2" fill="#2d5a8c"/>
                </svg>
            `;

            boats.appendChild(boat);

            boat.animate(
                [
                    { left: '-70px' },
                    { left: (boats.clientWidth + 70) + 'px' }
                ],
                {
                    duration: 25000 + Math.random() * 25000,
                    iterations: Infinity,
                    easing: 'linear',
                    delay: -Math.random() * 30000
                }
            );
        }
    }

    // Элементы чата
    const messages = document.getElementById('chatMessages');
    const input = document.getElementById('chatInput');
    const sendButton = document.getElementById('sendMessage');
    const recordButton = document.getElementById('recordVoice');
    const status = document.getElementById('recordStatus');

    if (!messages) return;

    // Добавление сообщения
    function addMessage(content, type) {
        const message = document.createElement('div');
        message.className = 'message ' + type;
        message.textContent = content;

        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;

        return message;
    }

    // Случайные ответы на ключевые слова
    function getReply(text) {
        const answers = [
            {
                words: ['привет', 'здравствуй', 'хай', 'добрый день'],
                replies: [
                    'Привет! Как твои дела?',
                    'Здравствуй! Рад знакомству!',
                    'Привет! Что нового?'
                ]
            },
            {
                words: ['учеба', 'учёба', 'вшэ', 'миэм', 'университет'],
                replies: [
                    'Учёба в ВШЭ бывает непростой, но интересной!',
                    'Мне нравится прикладная математика. Особенно задачи, связанные с анализом данных.',
                    'Сейчас много времени уделяю математике и программированию.'
                ]
            },
            {
                words: ['python', 'программирование', 'код', 'c++'],
                replies: [
                    'Программирование занимает большую часть моего времени.',
                    'Мне нравится разбираться в том, как устроены алгоритмы.',
                    'Сейчас работаю с Python и C++. А какие языки нравятся тебе?'
                ]
            },
            {
                words: ['работа', 'x5', 'стажировка'],
                replies: [
                    'У меня был опыт работы с A/B-тестами и анализом данных в X5 Tech.',
                    'Мне интересно решать реальные бизнес-задачи с помощью данных.'
                ]
            },
            {
                words: ['проект', 'проекты', 'github'],
                replies: [
                    'Мои проекты можно посмотреть в разделе выше!',
                    'Сейчас особенно интересуюсь машинным обучением и автономным транспортом.'
                ]
            },
            {
                words: ['машинное обучение', 'machine learning', 'нейросеть', 'data science'],
                replies: [
                    'Это одно из моих главных направлений интересов!',
                    'Мне особенно интересны практические задачи машинного обучения.',
                    'Data Science объединяет математику, программирование и аналитику — отличное сочетание!'
                ]
            }
        ];

        const textLower = text.toLowerCase();
        const matched = answers.filter(item =>
            item.words.some(word => textLower.includes(word))
        );

        let variants;

        if (matched.length) {
            variants = matched[Math.floor(Math.random() * matched.length)].replies;
        } else {
            variants = [
                'Интересно! Расскажи немного подробнее.',
                'Хороший вопрос, нужно подумать!',
                'Согласен, это интересная тема.',
                'Кстати, а чем ты сейчас занимаешься?',
                'Понял тебя! Что ещё интересного?'
            ];
        }

        return variants[Math.floor(Math.random() * variants.length)];
    }

    // Отправка текста
    function sendMessage() {
        const text = input.value.trim();

        if (!text) return;

        addMessage(text, 'sent');
        input.value = '';

        setTimeout(function () {
            addMessage(getReply(text), 'received');
        }, 700 + Math.random() * 1000);
    }

    sendButton.addEventListener('click', sendMessage);

    input.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
            sendMessage();
        }
    });

    // Запись голосового сообщения
    let recorder;
    let audioChunks = [];
    let recording = false;

    recordButton.addEventListener('click', async function () {
        if (recording) {
            recorder.stop();
            return;
        }

        if (!navigator.mediaDevices || !window.MediaRecorder) {
            status.textContent = 'Запись не поддерживается этим браузером.';
            return;
        }

        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                audio: true
            });

            recorder = new MediaRecorder(stream);
            audioChunks = [];

            recorder.ondataavailable = function (event) {
                if (event.data.size > 0) {
                    audioChunks.push(event.data);
                }
            };

            recorder.onstop = function () {
                const audioBlob = new Blob(audioChunks, {
                    type: recorder.mimeType
                });

                const audioURL = URL.createObjectURL(audioBlob);

                const message = document.createElement('div');
                message.className = 'message sent';

                const audio = document.createElement('audio');
                audio.controls = true;
                audio.src = audioURL;

                message.appendChild(document.createTextNode('Голосовое сообщение'));
                message.appendChild(audio);

                messages.appendChild(message);
                messages.scrollTop = messages.scrollHeight;

                stream.getTracks().forEach(track => track.stop());

                recording = false;
                recordButton.textContent = '🎙';
                status.textContent = 'Голосовое сообщение записано.';
            };

            recorder.start();
            recording = true;

            recordButton.textContent = '⏹';
            status.textContent = 'Идёт запись... Нажми ⏹, чтобы закончить.';

        } catch (error) {
            status.textContent = 'Не удалось получить доступ к микрофону.';
        }
    });
};
