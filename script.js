// 애플리케이션 상태 관리 객체
const AppState = {
    games: [],
    currentEditIndex: -1,
    mediaRecorder: null,
    recordedAudio: null,
    audioChunks: [],
    modalAudio: null,
    currentAudio: null,
    currentButton: null
};

// DOM 요소 캐시
const DOM = {
    gamesGrid: null,
    gameModal: null,
    gameForm: null,
    modalTitle: null,
    gameTitle: null,
    gameEmoji: null,
    gameDescription: null,
    gameDifficulty: null,
    voiceRecording: null,
    voiceStatus: null,
    recordBtn: null,
    stopBtn: null,
    playBtn: null,
    audioPlayer: null,
    audioElement: null,
    rulesList: null,
    closeBtn: null,
    addGameBtn: null
};

// DOM 요소 초기화
function initializeDOM() {
    DOM.gamesGrid = document.getElementById('gamesGrid');
    DOM.gameModal = document.getElementById('gameModal');
    DOM.gameForm = document.getElementById('gameForm');
    DOM.modalTitle = document.getElementById('modalTitle');
    DOM.gameTitle = document.getElementById('gameTitle');
    DOM.gameEmoji = document.getElementById('gameEmoji');
    DOM.gameDescription = document.getElementById('gameDescription');
    DOM.gameDifficulty = document.getElementById('gameDifficulty');
    DOM.voiceRecording = document.getElementById('voiceRecording');
    DOM.voiceStatus = document.getElementById('voiceStatus');
    DOM.recordBtn = document.getElementById('recordBtn');
    DOM.stopBtn = document.getElementById('stopBtn');
    DOM.playBtn = document.getElementById('playBtn');
    DOM.audioPlayer = document.getElementById('audioPlayer');
    DOM.audioElement = document.getElementById('audioElement');
    DOM.rulesList = document.getElementById('rulesList');
    DOM.closeBtn = document.querySelector('.close');
    DOM.addGameBtn = document.querySelector('.add-game-btn');
}

// 로컬 스토리지에서 게임 데이터 로드
function loadGames() {
    const savedGames = localStorage.getItem('drinkingGames');
    if (savedGames) {
        AppState.games = JSON.parse(savedGames);
    } else {
        // 기본 게임 데이터
        AppState.games = [
            {
                title: '딸기',
                emoji: '🍓',
                description: '한국에서 가장 인기 있는 술게임 중 하나로, 간단한 규칙으로 누구나 쉽게 즐길 수 있습니다.',
                difficulty: 'easy',
                audioData: null,
                rules: [
                    '참가자들이 원형으로 둘러앉습니다',
                    '시작하는 사람이 "딸기"라고 말합니다',
                    '다음 사람은 "딸기 딸기"라고 말합니다',
                    '계속해서 딸기 개수를 하나씩 늘려가며 말합니다',
                    '실수하거나 망설이는 사람이 술을 마십니다'
                ]
            },
            {
                title: '바보',
                emoji: '🤪',
                description: '빠른 반응과 집중력이 필요한 게임으로, 분위기를 띄우기 좋은 술게임입니다.',
                difficulty: 'easy',
                audioData: null,
                rules: [
                    '참가자들이 원형으로 둘러앉습니다',
                    '시작하는 사람이 오른쪽 사람을 가리키며 "바보"라고 말합니다',
                    '가리킴받은 사람은 왼쪽 사람을 가리키며 "똑똑해"라고 말합니다',
                    '"똑똑해"를 받은 사람은 다시 오른쪽을 가리키며 "바보"라고 말합니다',
                    '반응이 느리거나 틀린 사람이 술을 마십니다'
                ]
            },
            {
                title: '369',
                emoji: '📊',
                description: '숫자에 3, 6, 9가 들어가면 박수를 치는 전통적인 게임의 술게임 버전입니다.',
                difficulty: 'medium',
                audioData: null,
                rules: [
                    '참가자들이 원형으로 둘러앉습니다',
                    '1부터 시작해서 숫자를 차례대로 말합니다',
                    '3, 6, 9가 들어가는 숫자는 "짝"이라고 말합니다',
                    '3, 6, 9가 여러 개 들어가면 "짝"의 개수만큼 말합니다',
                    '실수하거나 망설이는 사람이 술을 마십니다'
                ]
            },
            {
                title: '타이탄릭',
                emoji: '🚢',
                description: '영화 타이탄릭을 모티브로 한 게임으로, 드라마틱한 연출이 가능한 재미있는 게임입니다.',
                difficulty: 'medium',
                audioData: null,
                rules: [
                    '참가자들이 원형으로 둘러앉습니다',
                    '시작하는 사람이 "타이탄릭"이라고 말합니다',
                    '다음 사람은 "아이스버그"라고 말합니다',
                    '그 다음 사람은 "피아노"라고 말합니다',
                    '그 다음 사람은 "로즈"라고 말합니다',
                    '그 다음 사람은 "잭"이라고 말합니다',
                    '실수하거나 순서를 틀린 사람이 술을 마십니다'
                ]
            },
            {
                title: '007빵',
                emoji: '🥖',
                description: '제임스 본드의 007을 모티브로 한 게임으로, 빠른 반응과 정확성이 중요한 게임입니다.',
                difficulty: 'hard',
                audioData: null,
                rules: [
                    '참가자들이 원형으로 둘러앉습니다',
                    '시작하는 사람이 "0"이라고 말합니다',
                    '다음 사람은 "0"이라고 말합니다',
                    '그 다음 사람은 "7"이라고 말합니다',
                    '그 다음 사람은 "빵"이라고 말하며 아무나 가리킵니다',
                    '가리킴받은 사람은 양쪽 사람이 "빵"이라고 말합니다',
                    '실수하거나 망설이는 사람이 술을 마십니다'
                ]
            },
            {
                title: '끝말잇기',
                emoji: '🎯',
                description: '한국어 실력과 창의력을 요구하는 전통적인 게임으로, 술자리에서 분위기를 돋우는 게임입니다.',
                difficulty: 'medium',
                audioData: null,
                rules: [
                    '참가자들이 원형으로 둘러앉습니다',
                    '시작하는 사람이 단어를 말합니다',
                    '다음 사람은 앞 단어의 마지막 글자로 시작하는 단어를 말합니다',
                    '이미 말한 단어는 다시 말할 수 없습니다',
                    '3초 안에 답하지 못하거나 틀린 단어를 말한 사람이 술을 마십니다'
                ]
            }
        ];
        saveGames(); // 기본 데이터 저장
    }
}

// 게임 데이터를 로컬 스토리지에 저장
function saveGames() {
    localStorage.setItem('drinkingGames', JSON.stringify(AppState.games));
}

// 음성 재생 중지
function stopSpeaking() {
    if (AppState.currentAudio) {
        if (AppState.currentAudio instanceof Audio) {
            AppState.currentAudio.pause();
            AppState.currentAudio.currentTime = 0;
        }
        AppState.currentAudio = null;
    }
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
    }
    if (AppState.currentButton) {
        AppState.currentButton.innerHTML = '🔊 음성설명';
        AppState.currentButton.title = '음성으로 설명 듣기';
        AppState.currentButton = null;
    }
}

// 음성 설명 기능 (녹음된 음성이 있으면 재생, 없으면 TTS)
function speakGame(button, title, description, audioData = null) {
    const wasPlaying = (button === AppState.currentButton);
    
    stopSpeaking();

    if (wasPlaying) {
        return;
    }

    const onEnd = () => {
        if (button === AppState.currentButton) {
            stopSpeaking();
        }
    };

    if (audioData) {
        const audio = new Audio(audioData);
        audio.onended = onEnd;
        audio.play().catch(e => {
            console.error('음성 재생 실패:', e);
            alert('음성 재생에 실패했습니다.');
            onEnd();
        });
        AppState.currentAudio = audio;
    } else if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(`${title} 게임입니다. ${description}`);
        utterance.lang = 'ko-KR';
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.onend = onEnd;
        speechSynthesis.speak(utterance);
        AppState.currentAudio = utterance;
    } else {
        alert('이 브라우저는 음성 기능을 지원하지 않습니다.');
        return;
    }

    button.innerHTML = '⏹️ 음성멈춤';
    button.title = '음성 멈춤';
    AppState.currentButton = button;
}

// 음성 녹음 시작
async function startRecording() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        AppState.mediaRecorder = new MediaRecorder(stream);
        AppState.audioChunks = [];
        
        AppState.mediaRecorder.ondataavailable = event => {
            AppState.audioChunks.push(event.data);
        };
        
        AppState.mediaRecorder.onstop = () => {
            const audioBlob = new Blob(AppState.audioChunks, { type: 'audio/wav' });
            const reader = new FileReader();
            reader.onload = () => {
                AppState.recordedAudio = reader.result;
                updateVoiceUI('recorded');
            };
            reader.readAsDataURL(audioBlob);
        };
        
        AppState.mediaRecorder.start();
        updateVoiceUI('recording');
        
    } catch (error) {
        console.error('녹음 권한이 필요합니다:', error);
        alert('마이크 권한이 필요합니다. 브라우저 설정에서 마이크 권한을 허용해주세요.');
    }
}

// 음성 녹음 중지
function stopRecording() {
    if (AppState.mediaRecorder && AppState.mediaRecorder.state === 'recording') {
        AppState.mediaRecorder.stop();
        AppState.mediaRecorder.stream.getTracks().forEach(track => track.stop());
    }
}

// 녹음된 음성 재생
function playRecording() {
    if (AppState.modalAudio) {
        AppState.modalAudio.pause();
        AppState.modalAudio.currentTime = 0;
    }

    if (AppState.recordedAudio) {
        AppState.modalAudio = new Audio(AppState.recordedAudio);
        AppState.modalAudio.play().catch(e => {
            console.error('음성 재생 실패:', e);
            AppState.modalAudio = null;
        });
        AppState.modalAudio.onended = () => {
            AppState.modalAudio = null;
        };
    }
}

// 음성 UI 업데이트
function updateVoiceUI(state) {
    DOM.voiceRecording.className = `voice-recording ${state}`;
    
    switch (state) {
        case 'recording':
            DOM.voiceStatus.textContent = '녹음 중...';
            DOM.recordBtn.style.display = 'none';
            DOM.stopBtn.style.display = 'inline-flex';
            DOM.playBtn.style.display = 'none';
            DOM.audioPlayer.style.display = 'none';
            break;
        case 'recorded':
            DOM.voiceStatus.textContent = '녹음 완료!';
            DOM.recordBtn.style.display = 'inline-flex';
            DOM.stopBtn.style.display = 'none';
            DOM.playBtn.style.display = 'inline-flex';
            DOM.audioPlayer.style.display = 'block';
            DOM.audioElement.src = AppState.recordedAudio;
            break;
        default:
            DOM.voiceStatus.textContent = '음성 녹음이 없습니다';
            DOM.recordBtn.style.display = 'inline-flex';
            DOM.stopBtn.style.display = 'none';
            DOM.playBtn.style.display = 'none';
            DOM.audioPlayer.style.display = 'none';
    }
}

// 게임 삭제
function deleteGame(index) {
    if (confirm('정말로 이 게임을 삭제하시겠습니까?')) {
        AppState.games.splice(index, 1);
        saveGames();
        renderGames();
    }
}

// 게임 수정
function editGame(index) {
    AppState.currentEditIndex = index;
    const game = AppState.games[index];
    
    DOM.modalTitle.textContent = '게임 수정';
    DOM.gameTitle.value = game.title;
    DOM.gameEmoji.value = game.emoji;
    DOM.gameDescription.value = game.description;
    DOM.gameDifficulty.value = game.difficulty;
    
    // 기존 음성 데이터 로드
    if (game.audioData) {
        AppState.recordedAudio = game.audioData;
        updateVoiceUI('recorded');
    } else {
        AppState.recordedAudio = null;
        updateVoiceUI('default');
    }
    
    // 규칙 리스트 업데이트
    DOM.rulesList.innerHTML = '';
    game.rules.forEach(rule => {
        addRule(rule);
    });
    
    DOM.gameModal.style.display = 'block';
}

// 새 게임 추가
function openAddModal() {
    AppState.currentEditIndex = -1;
    DOM.modalTitle.textContent = '새로운 게임 추가';
    DOM.gameForm.reset();
    
    // 음성 녹음 초기화
    AppState.recordedAudio = null;
    updateVoiceUI('default');
    
    // 규칙 리스트 초기화
    DOM.rulesList.innerHTML = '<li><input type="text" placeholder="게임 방법을 입력하세요" required><button type="button" class="remove-rule">-</button></li>';
    
    DOM.gameModal.style.display = 'block';
}

// 모달 닫기
function closeModal() {
    DOM.gameModal.style.display = 'none';
    
    // 모달이 닫힐 때 재생 중인 오디오 중지
    if (AppState.modalAudio) {
        AppState.modalAudio.pause();
        AppState.modalAudio = null;
    }
    DOM.audioElement.pause();
    DOM.audioElement.currentTime = 0;
}

// 규칙 추가
function addRule(value = '') {
    const li = document.createElement('li');
    li.innerHTML = `
        <input type="text" placeholder="게임 방법을 입력하세요" value="${value}" required>
        <button type="button" class="remove-rule">-</button>
    `;
    DOM.rulesList.appendChild(li);
}

// 규칙 제거
function removeRule(button) {
    if (DOM.rulesList.children.length > 1) {
        button.parentElement.remove();
    }
}

// 게임 목록 렌더링
function renderGames() {
    DOM.gamesGrid.innerHTML = '';
    
    AppState.games.forEach((game, index) => {
        const difficultyText = {
            'easy': '쉬움',
            'medium': '보통',
            'hard': '어려움'
        };
        
        const rulesHtml = game.rules.map(rule => `<li>${rule}</li>`).join('');
        
        const gameCard = document.createElement('div');
        gameCard.className = 'game-card';
        gameCard.innerHTML = `
            <h2 class="game-title">${game.title} ${game.emoji}</h2>
            <p class="game-description">${game.description}</p>
            <div class="game-rules">
                <h3>게임 방법</h3>
                <ul>${rulesHtml}</ul>
            </div>
            <div class="game-controls">
                <span class="difficulty ${game.difficulty}">난이도: ${difficultyText[game.difficulty]}</span>
                <div class="control-buttons">
                    <button class="btn btn-voice" data-title="${game.title}" data-description="${game.description.replace(/'/g, "\\'")}" data-audio="${game.audioData || ''}" title="음성으로 설명 듣기">
                        🔊 음성설명
                    </button>
                    <button class="btn btn-edit" data-index="${index}" title="게임 수정">
                        ✏️ 수정
                    </button>
                    <button class="btn btn-delete" data-index="${index}" title="게임 삭제">
                        🗑️ 삭제
                    </button>
                </div>
            </div>
        `;
        DOM.gamesGrid.appendChild(gameCard);
    });
}

// 이벤트 리스너 등록
function initializeEventListeners() {
    // 새 게임 추가 버튼
    const cancelBtn = document.querySelector('.btn-cancel');
    if(cancelBtn) {
        cancelBtn.addEventListener('click', closeModal);
    }

    DOM.addGameBtn.addEventListener('click', openAddModal);
    
    // 모달 닫기 버튼
    DOM.closeBtn.addEventListener('click', closeModal);
    
    // 모달 외부 클릭 시 닫기
    DOM.gameModal.addEventListener('click', (event) => {
        if (event.target === DOM.gameModal) {
            closeModal();
        }
    });
    
    // 폼 제출
    DOM.gameForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(DOM.gameForm);
        const rules = Array.from(document.querySelectorAll('#rulesList input')).map(input => input.value).filter(rule => rule.trim() !== '');
        
        const gameData = {
            title: formData.get('title'),
            emoji: formData.get('emoji') || '🍻',
            description: formData.get('description'),
            difficulty: formData.get('difficulty'),
            audioData: AppState.recordedAudio,
            rules: rules
        };
        
        if (AppState.currentEditIndex >= 0) {
            AppState.games[AppState.currentEditIndex] = gameData;
        } else {
            AppState.games.push(gameData);
        }
        
        saveGames();
        renderGames();
        closeModal();
    });
    
    // 음성 녹음 버튼들
    DOM.recordBtn.addEventListener('click', startRecording);
    DOM.stopBtn.addEventListener('click', stopRecording);
    DOM.playBtn.addEventListener('click', playRecording);
    
    // 규칙 추가 버튼
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('add-rule')) {
            addRule();
        }
        
        if (e.target.classList.contains('remove-rule')) {
            removeRule(e.target);
        }
    });
    
    // 게임 카드 버튼들 (동적으로 생성되므로 이벤트 위임 사용)
    DOM.gamesGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-voice')) {
            const title = e.target.dataset.title;
            const description = e.target.dataset.description;
            const audioData = e.target.dataset.audio;
            speakGame(e.target, title, description, audioData);
        }
        
        if (e.target.classList.contains('btn-edit')) {
            const index = parseInt(e.target.dataset.index);
            editGame(index);
        }
        
        if (e.target.classList.contains('btn-delete')) {
            const index = parseInt(e.target.dataset.index);
            deleteGame(index);
        }
    });
}

// PWA 설치 프롬프트
let deferredPrompt;

// PWA 설치 가능 시 이벤트
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    // 설치 버튼 표시 (선택사항)
    showInstallButton();
});

// PWA 설치 버튼 표시
function showInstallButton() {
    // 설치 버튼을 원하는 위치에 동적으로 추가할 수 있습니다
    console.log('PWA 설치 가능');
}

// PWA 설치
function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('PWA 설치됨');
            }
            deferredPrompt = null;
        });
    }
}

// 모바일 최적화: 터치 이벤트 개선
function addMobileOptimizations() {
    // 스크롤 개선
    document.body.style.webkitOverflowScrolling = 'touch';
    
    // 더블탭 줌 방지
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // 키보드 올라올 때 뷰포트 조정
    const viewport = document.querySelector('meta[name=viewport]');
    window.addEventListener('resize', () => {
        if (window.innerHeight < 500) {
            viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, user-scalable=no, viewport-fit=cover');
        } else {
            viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, user-scalable=no');
        }
    });
}

// 모바일에서 음성 녹음 권한 요청 개선
function requestMicrophonePermission() {
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(() => {
                console.log('마이크 권한 허용됨');
            })
            .catch((error) => {
                console.log('마이크 권한 거부됨:', error);
                // 사용자에게 권한 설정 안내
                showMicrophonePermissionGuide();
            });
    }
}

// 마이크 권한 안내 표시
function showMicrophonePermissionGuide() {
    const guide = document.createElement('div');
    guide.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 20px;">
            <div style="background: white; padding: 30px; border-radius: 15px; text-align: center; max-width: 300px;">
                <h3>🎤 마이크 권한 필요</h3>
                <p style="margin: 15px 0;">음성 녹음 기능을 사용하려면 마이크 권한이 필요합니다.</p>
                <p style="font-size: 0.9rem; color: #666;">브라우저 설정에서 마이크 권한을 허용해주세요.</p>
                <button onclick="this.parentElement.parentElement.remove()" style="margin-top: 20px; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 8px; cursor: pointer;">
                    확인
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(guide);
}

// Service Worker 등록
function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('sw.js')
                .then((registration) => {
                    console.log('SW registered: ', registration);
                })
                .catch((registrationError) => {
                    console.log('SW registration failed: ', registrationError);
                });
        });
    }
}

// 애플리케이션 초기화
function initializeApp() {
    initializeDOM();
    loadGames();
    renderGames();
    initializeEventListeners();
    addMobileOptimizations();
    registerServiceWorker();
    
    // 모바일에서 마이크 권한 미리 요청 (선택사항)
    // requestMicrophonePermission();
}

// DOM 로드 완료 시 애플리케이션 초기화
document.addEventListener('DOMContentLoaded', initializeApp);
