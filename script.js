// Highly curated, child-friendly elementary morning writing prompts by difficulty
const writingPrompts = {
    1: [
        { id: "1-1", icon: "🧸", title: "가장 좋아하는 인형이나 장난감 친구를 소개해 주세요. 왜 좋은가요?", hint: "장난감의 생김새나 함께 놀았을 때의 즐거운 기분을 떠올려 봐요." },
        { id: "1-2", icon: "🍦", title: "맛있는 아이스크림 나라에 간다면 어떤 맛의 아이스크림을 제일 먼저 먹고 싶나요?", hint: "세상에 존재하지 않는 나만의 맛있는 비밀 레시피를 상상해 보세요!" },
        { id: "1-3", icon: "🐶", title: "만약 동물의 말을 완벽히 알아들을 수 있게 된다면, 어떤 동물과 이야기하고 싶나요?", hint: "키우는 반려동물이나 동물원에 있는 사자에게 하고 싶은 첫 마디를 적어봐요." },
        { id: "1-4", icon: "🎈", title: "하늘에 둥실둥실 떠오르는 풍선을 탄다면 어디로 여행을 가고 싶나요?", hint: "폭신폭신한 구름 속인지, 알록달록 과자 나라인지 마음껏 그려봐요." },
        { id: "1-5", icon: "🌈", title: "만약 내가 무지개의 여덟 번째 색깔을 발명할 수 있다면, 무슨 색으로 이름을 지어줄 건가요?", hint: "새콤한 오렌지 색일 수도 있고, 반짝이는 눈부신 실버 색일 수도 있어요!" },
        { id: "1-6", icon: "🦸", title: "내 몸이 엄지손가락만큼 작아진다면, 우리 교실 구석구석에서 무엇을 하고 놀고 싶나요?", hint: "연필깎이가 멋진 비행기가 되고, 지우개가 편안한 소파가 될지도 몰라요." }
    ],
    2: [
        { id: "2-1", icon: "☔", title: "비가 아주 많이 내리는 날, 꼭 우산을 쓰고 빗물 웅덩이에 첨벙거려야 하는 특별한 이유는 무엇일까요?", hint: "아이들이 생각하는 비 오는 날 최고의 장난이나 기억에 남는 추억을 이야기해 주세요." },
        { id: "2-2", icon: "🥦", title: "편식하는 나에게 시금치나 브로콜리가 밤중에 몰래 찾아와 말을 건다면 어떤 대화를 나눌 것 같나요?", hint: "초록색 채소들이 자기들을 조금만 더 사랑해달라고 속삭이는 상황을 써보세요." },
        { id: "2-3", icon: "🐱", title: "만약 우리 집 고양이(또는 다른 동물)가 나 몰래 밤마다 비밀 학교에 간다면 거기서 무엇을 배울까요?", hint: "쥐를 잘 잡는 법, 혹은 사람에게 귀엽게 애교를 부려 간식을 더 많이 받아내는 기술 등 상상해 봐요." },
        { id: "2-4", icon: "🍫", title: "내가 초콜릿으로 가득 찬 커다란 집에서 하루 동안만 살 수 있다면 무엇부터 먹을 것인가요?", hint: "초콜릿 문손잡이, 쿠키 지붕, 젤리 침대 등 침이 꿀꺽 넘어가는 집을 떠올려봐요." },
        { id: "2-5", icon: "🌟", title: "하늘에 아주 밝게 빛나는 별똥별이 내 침대 아래로 뚝 떨어졌어요. 어디로 숨길 것이고, 어떤 소원을 빌 것인가요?", hint: "부모님께 안 들키게 양말 통에 숨기거나 침대 뒤에 숨겨두는 재치있는 상황을 그려보세요." },
        { id: "2-6", icon: "🪄", title: "나에게 단 하나의 마법 주문을 외울 수 있는 지팡이가 생긴다면, 무엇을 가장 먼저 바꾸고 싶나요?", hint: "우리 강아지의 생각을 아는 마법, 혹은 숙제를 한 번에 끝내주는 기특한 마법일까요?" }
    ],
    3: [
        { id: "3-1", icon: "🦕", title: "어느 날 학교 뒷마당에서 아주 오래된 아기 공룡의 알을 발견했어요. 알이 깨어나면 어떻게 키우고 싶나요?", hint: "공룡의 귀여운 먹이, 같이 교실에서 공부할 수 있는 비밀 요령 등을 구체적으로 세워보세요." },
        { id: "3-2", icon: "👑", title: "내가 오늘 하루만 우리 반의 임시 선생님이 된다면, 어떤 특별한 수업 규칙을 만들어서 운영할 건가요?", hint: "급식에 꼭 아이스크림을 주는 규칙, 혹은 체육 시간을 3교시 동안 하는 꿈같은 상상도 좋아요." },
        { id: "3-3", icon: "🕰️", title: "10년 뒤의 어른이 된 나에게 타임머신 편지를 보낼 수 있다면, 어떤 응원의 말을 건네고 싶나요?", hint: "지금 3학년인 내가 미래의 20대 내 모습에게 가장 궁금한 질문을 던져보세요." },
        { id: "3-4", icon: "🥪", title: "나만의 우주선 샌드위치를 만든다면 어떤 색다르고 맛있는 재료들을 겹겹이 쌓아 올릴 것인가요?", hint: "딸기잼, 구운 마시멜로, 감자칩처럼 어울릴 것 같지 않지만 최고로 맛날 조합을 발명해 봐요." },
        { id: "3-5", icon: "👻", title: "전혀 무섭지 않고 장난만 엄청 좋아하는 아기 유령을 방에 두게 되었어요. 친구들에게 어떻게 자랑할까요?", hint: "물건을 살짝 공중에 띄우는 신기한 개인기를 가진 똑똑한 단짝 친구 이야기를 펼쳐보세요." },
        { id: "3-6", icon: "🚲", title: "나에게 페달을 밟으면 밤하늘 은하수를 수놓으며 달리는 하늘 나는 자전거가 있다면 누구와 함께 가고 싶나요?", hint: "우주선을 제치고 달 밑을 지나면서 나누고 싶은 재미난 이야기들을 적어봐요." }
    ],
    4: [
        { id: "4-1", icon: "🦸‍♂️", title: "나에게 딱 하루 동안만 투명인간이 될 수 있는 마법 망토가 주어진다면, 가장 먼저 무엇을 하고 싶나요?", hint: "단순한 장난에서 벗어나 누군가를 비밀리에 도와주거나 평소에 가보고 싶었던 흥미진진한 장소를 방문해 봐요." },
        { id: "4-2", icon: "🍀", title: "나에게 세상 모든 불행을 없애고 100% 최고의 행운을 채워주는 네잎클로버 물약이 있다면, 지금 당장 누구에게 나누어줄까요?", hint: "매일 일하시느라 지쳐 보이시는 부모님, 혹은 성적 때문에 고민하는 친한 단짝 친구를 떠올려봐요." },
        { id: "4-3", icon: "🏫", title: "서봉초등학교 운동장에 어마어마한 워터파크 물놀이 미끄럼틀을 설치한다면, 체육 수업은 어떻게 달라져야 할까요?", hint: "체육 시간마다 신나는 수영 시합을 펼치거나 선생님과 다 같이 물총 대전을 하는 하루를 실감 나게 상상해봐요." },
        { id: "4-4", icon: "📦", title: "바닷가 백사장에 파묻힌 먼지 가득 쌓인 보물상자를 열었더니, 금은보화 대신 편지 한 통만 들어있었습니다. 무슨 내용이었을까요?", hint: "보물보다 백배 더 가치 있는 교훈이나 진정한 행복을 일깨우는 따스하고 신비한 편지 내용을 상상해봐요." },
        { id: "4-5", icon: "🎨", title: "내가 만약 세상의 모든 감정을 색깔로 표현하는 화가라면, '기쁨'과 '속상함'을 각각 어떤 알록달록한 색깔로 그릴 건가요?", hint: "각 감정마다 연상되는 향기나 맛, 그리고 주변의 상황들을 결부시켜 자세히 적어보세요." },
        { id: "4-6", icon: "🍕", title: "세상에서 단 한 종류의 음식만 남겨두고 다른 모든 음식을 없애야 한다면, 어떤 음식을 살려두실 건가요?", hint: "그 음식을 선택한 강력하고 영양 만점인 타당한 이유와 나의 최애 음식을 자랑해 봐요." }
    ],
    5: [
        { id: "5-1", icon: "🌍", title: "만약 전 세계의 영토를 자유롭게 넘나들 수 있는 하늘 위 공중도시를 건설한다면, 그 도시의 헌법 제1조는 무엇으로 할까요?", hint: "평화, 환경 보호, 상호 배려 등 인류 전체가 약속해야 할 의미 있는 가치를 담아 명확히 진술해봐요." },
        { id: "5-2", icon: "🧠", title: "사람의 마음을 미리 읽어내는 '생각 감지 헬멧'을 개발한 과학자가 나타났습니다. 이 발명품은 우리 사회에 이득일까요, 손해일까요?", hint: "거짓말을 없앨 수 있다는 이점과 함께, 사생활이 하나도 보장되지 않는 단점을 나누어 논리적인 내 생각을 밝혀봐요." },
        { id: "5-3", icon: "🤝", title: "내가 생각하는 진정한 '친한 친구(단짝)'의 기준은 무엇인가요? 성품과 행동의 측면에서 서술해 주세요.", hint: "나에게 늘 칭찬만 해주는 친구가 좋은 것인지, 아니면 부족함을 차분히 말해주는 친구가 참된 우정인지 깊이 고민해 봐요." },
        { id: "5-4", icon: "⏳", title: "일주일 동안 인터넷, 스마트폰, TV를 전혀 사용할 수 없는 '스마트 단식' 기간을 갖는다면 내 일상은 어떻게 채워질까요?", hint: "처음의 답답함을 지나 결국에는 어떤 아기자기한 오프라인 놀이와 대화로 가득할지 시뮬레이션해 보세요." },
        { id: "5-5", icon: "🎭", title: "아침 등교 시간, 내 머리 위에 그날의 기분과 스트레스 지수가 실시간으로 표시되는 전광판이 달린다면 어떨까요?", hint: "친구들과 마주칠 때 편할 것 같나요? 혹은 오해를 덜 수 있을지, 상대방의 전광판을 보는 내 모습을 그려보세요." },
        { id: "5-6", icon: "🐾", title: "야생 동물이 멸종 위기에 처한 깊은 이유를 살펴보고, 동물이 인간에게 편지를 보낸다면 어떤 외침을 남겼을지 대역으로 적어주세요.", hint: "인간 중심적인 지구 개발에 대한 따끔하고 뼈 있는 숲속 동물들의 일침과 공존의 필요성을 말해봅니다." }
    ],
    6: [
        { id: "6-1", icon: "🚀", title: "만약 전 우주의 평화와 자원을 수호하는 우주 정거장에 초대 사령관으로 부임한다면 어떤 은하계 프로젝트를 시행하겠습니까?", hint: "새로운 외계 문명과의 평화 조약 수립법, 무분별한 우주 쓰레기를 수거하는 기상천외한 아이디어를 논리정연하게 작성해 봐요." },
        { id: "6-2", icon: "⚖️", title: "동물원과 아쿠아리움을 모두 폐지하고 모든 동물을 자연으로 돌려보내야 한다는 급격한 환경론자들의 주장에 대한 나의 입장은 어떠한가요?", hint: "멸종위기종 복원과 생태 교육이라는 장점과 동물권 보호 및 자유라는 핵심 쟁점을 두고 나만의 확실한 근거를 서술해봐요." },
        { id: "6-3", icon: "🎞️", title: "나의 인생 6년을 하나의 다큐멘터리 영화로 제작한다면, 그 영화의 제목은 무엇이며 가장 감동적인 명장면은 무엇인가요?", hint: "초등학교 시절 중 가장 기억에 남는 깊은 우정, 성장의 아픔을 극복했던 빛나는 터닝 포인트 순간을 디테일하게 떠올려봐요." },
        { id: "6-4", icon: "🤖", title: "인공지능(AI)이 화가, 작가, 작곡가 등의 모든 예술적 분야까지 완벽히 정복한다면 인간의 참된 고유 가치는 어디에서 찾아야 할까요?", hint: "기술의 발전이 인간 고유의 감성, 불완전하지만 따뜻한 연대의 가치와 대체 불가능한 아름다움을 이길 수 있을지에 대해 써봐요." },
        { id: "6-5", icon: "🗺️", title: "내가 겪었던 가장 큰 실수나 어리석은 실패에서 도출해 낸 소중한 나만의 인생 지혜 혹은 '인생 매뉴얼'을 후배들을 위해 공유해 주세요.", hint: "틀린 경험이나 실패가 결코 부끄러운 일이 아니라, 더 탄탄하게 자랄 수 있게 해준 성장 거름이었다는 관점으로 이야기를 펼쳐보세요." },
        { id: "6-6", icon: "🎓", title: "초등학교를 멋지게 졸업하고 중학교로 나아가는 이 시점에서, 내 삶의 최고의 나침반이 되어준 소중한 가치는 무엇인가요?", hint: "정직, 성실, 용기, 끈기 등 나를 단단히 붙잡아 주는 핵심 덕목 하나를 선정해 그 이유와 나의 포부를 당당히 전해보세요." }
    ]
};

// App State
let currentGrade = null;
let currentPromptId = null;
let lastSelectedPrompts = {}; // Keeps track of unique recommendations to prevent consecutive repeats
let audioCtx = null;

// Initialize App on Window Load
window.onload = function() {
    // Apply bounce entrance to default cards
    const promptCard = document.getElementById('prompt-card');
    promptCard.classList.add('pop-effect');
    
    // Textarea real-time character counting listener
    const textarea = document.getElementById('notebook-textarea');
    const countSpan = document.getElementById('char-count');
    textarea.addEventListener('input', () => {
        countSpan.innerText = `공책에 적은 글자 수: ${textarea.value.length}자`;
    });
};

// Safe play sound effect function using Web Audio API to bypass CDN and network issues
function playSound(type) {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);

        if (type === 'click') {
            // Quick warm tone for normal interactions
            osc.type = 'sine';
            osc.frequency.setValueAtTime(330, audioCtx.currentTime); // E4
            osc.frequency.exponentialRampToValueAtTime(660, audioCtx.currentTime + 0.15); // E5
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.15);
        } else if (type === 'roll') {
            // Exciting double blip chime
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
            osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.08); // G5
            osc.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.25); // C6
            gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.25);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.25);
        } else if (type === 'success') {
            // Elegant happy chime
            osc.type = 'sine';
            osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
            osc.frequency.exponentialRampToValueAtTime(1318.51, audioCtx.currentTime + 0.3); // E6
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.3);
        }
    } catch (err) {
        console.log("Web Audio API not supported or user interaction required:", err);
    }
}

// Grade Select Handler
function selectGrade(grade) {
    playSound('click');
    currentGrade = grade;

    // Highlight chosen button
    document.querySelectorAll('.grade-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(`btn-grade-${grade}`).classList.add('active');

    // Change prompt card border theme color based on grade chosen
    const card = document.getElementById('prompt-card');
    card.className = "bg-white cute-border rounded-3xl p-6 md:p-8 relative overflow-hidden flex-grow flex flex-col justify-between transition-all duration-300 min-h-[300px]";
    
    const themeClasses = {
        1: 'cute-shadow-pink',
        2: 'cute-shadow-orange',
        3: 'cute-shadow-yellow',
        4: 'cute-shadow-green',
        5: 'cute-shadow-blue',
        6: 'cute-shadow-purple'
    };
    card.classList.add(themeClasses[grade]);

    // Load and draw prompt
    loadPromptForGrade(grade);

    // Display student quick-write board
    document.getElementById('write-area').classList.remove('hidden');
    document.getElementById('write-area').classList.add('pop-effect');
}

// Core logic to query and select unique writing prompt
function loadPromptForGrade(grade) {
    const list = writingPrompts[grade];
    if (!list || list.length === 0) return;

    // Prevent repetition of the immediately previous prompt
    let availablePrompts = list.filter(item => item.id !== lastSelectedPrompts[grade]);
    if (availablePrompts.length === 0) {
        availablePrompts = list; // Fallback if list size is 1
    }

    const randomIndex = Math.floor(Math.random() * availablePrompts.length);
    const selected = availablePrompts[randomIndex];
    
    // Track the recommendation
    lastSelectedPrompts[grade] = selected.id;
    currentPromptId = selected.id;

    // Update UI
    document.getElementById('prompt-loading-container').classList.add('hidden');
    const content = document.getElementById('prompt-content-container');
    content.classList.remove('hidden');

    // Set content data
    document.getElementById('display-grade-badge').innerText = `🎒 ${grade}학년 추천 아침 주제`;
    document.getElementById('display-icon').innerText = selected.icon;
    document.getElementById('display-title').innerText = selected.title;
    document.getElementById('display-hint').innerText = selected.hint;

    // Pop card visual effect
    const card = document.getElementById('prompt-card');
    card.classList.remove('pop-effect');
    void card.offsetWidth; // Trigger reflow
    card.classList.add('pop-effect');
}

// Roll Another Prompt (Shake card, play audio, redraw topic)
function rollAnotherPrompt() {
    if (!currentGrade) {
        showToast("학년을 먼저 선택해 주세요! 🌱");
        return;
    }
    playSound('roll');

    // Apply funny shake effect during roll
    const card = document.getElementById('prompt-card');
    card.classList.add('shake-effect');
    
    setTimeout(() => {
        card.classList.remove('shake-effect');
        loadPromptForGrade(currentGrade);
    }, 300);
}

// Clean custom toast notification mechanism
function showToast(message) {
    const toast = document.getElementById('toast-message');
    const toastText = document.getElementById('toast-text');
    
    toastText.innerText = message;
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
    }, 3000);
}

// Reset text editor content
function clearNotebook() {
    playSound('click');
    const textarea = document.getElementById('notebook-textarea');
    if (textarea.value.trim() !== "") {
        const conf = confirm("공책에 적어둔 글을 모두 지우고 새 종이로 교체할까요?");
        if (conf) {
            textarea.value = "";
            document.getElementById('char-count').innerText = "공책에 적은 글자 수: 0자";
            showToast("지우개로 공책을 지웠어요! 🧼");
        }
    } else {
        showToast("공책이 이미 새 종이처럼 비어있어요! ✨");
    }
}

// Robust clipboard copying function via document.execCommand fallback
function copyNotebookText() {
    const textarea = document.getElementById('notebook-textarea');
    const textToCopy = textarea.value.trim();

    if (!textToCopy) {
        showToast("공책에 아직 글을 쓰지 않았어요! 생각을 적고 복사해 보세요. ✏️");
        return;
    }

    // Create temporary input element for legacy iframe sandbox support
    const tempInput = document.createElement("textarea");
    tempInput.value = textToCopy;
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999); // Mobile responsiveness support

    try {
        document.execCommand("copy");
        playSound('success');
        showToast("📋 글 복사 성공! 배움공책이나 비밀 패들릿에 붙여넣어 봐요!");
    } catch (err) {
        showToast("글 복사 도중 약간의 에러가 났어요. 😢");
    }

    document.body.removeChild(tempInput);
}
