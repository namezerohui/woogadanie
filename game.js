const CHARACTERS = {
    "Шен": {
      char: "assets/shen.png",
    },
    "Система": {
      char: "",
      color: "rgba(67, 255, 255, 0.85)"
    },
    "Муан": {
      char: "assets/muan.png",
    },
    "Лев": {
      char: "assets/Lev.png",
    },
    "Се Аннис": {
      char: "assets/annis.png"
    },
    "Се Аннис(?)": {
      char: "assets/annis.png",
       color: "rgba(99, 40, 40, 0.85)"
    },
    "Риту": {
      char: "assets/ritu.png",
    },
    "Волчара": {
      char: "assets/volch.png",
    },
    "Ал Луар": {
      char: "assets/al.png"
    },
    "Рэн": {
      char: "assets/ren.png",
    },
    "Ер": {
      char: "assets/er.png",
    },
    "Шиан": {
      char: "assets/shian.png",
      color: "rgba(90, 17, 66, 0.85)"
    },
    "Доместос": {
      char: "assets/dom.png",
      color: "rgba(95, 5, 5, 0.85)"
    },
    "Ю Си": {
      char: "assets/si.png",
    }
  };
  const dialogBox = document.getElementById("dialog-box");
const characterEl = document.getElementById("character");


const scenes = [
    {
      name: "Система",
      text: "Муан пригласил вас на свидание!",
      next: 1
    },
    {
      name: "Муан",
      text: "Я никого не приглашал",
      choices: [
        { text: "пройти мимо этого сюра", next: 6 },
        { text: "подыграть системе", next: 2 }
      ]
    },
    {
      name: "Муан",
      text: "Шену это не понравится..",
      next: 3
    },
    {
      name: "Шен",
      text: "Меня больше беспокоит отсутствие фона за нами",
      next: 4
    },
    {
      name: "Система",
      text: "Разработчику не хватило бюджета(силы воли) чтобы завезти нам нормальный фон, но я могу что-то придумать",
      next: 5
       
    },
    {
      name: "Муан",
      text: "...",
      bg: "url('assets/back.jpg') center/cover no-repeat",
      ending: true,
      endingTitle: "В новом 2027 году вы побываете во многих загадочных местах.. например на даче"
    },
    {
      name: "Система",
      text: "Уходя, вы встретили пользователя №2",
      next: 7
    },
    {
      name: "Шен",
      text: "Не верь глазам, он идёт",
      next: 8
       
    },
    {
      name: "Лев",
      text: "Друг мой не беги!",
      next: 9
       
    },
    {
      name: "Шен",
      text: "Старейшина? О боже, что с тобой?!",
      next: 10
       
    },
    {
      name: "Лев",
      text: "ЧТо? Что со мной?!",
      next: 11
       
    },
    {
      name: "Шен",
      text: "Ты выглядишь весьма эффектно",
      next: 12
       
    },
    {
      name: "Лев",
      text: "Де-зин-фек-ци-я!",
      next: 13
       
    },
    {
      name: "Лев",
      text: "Попробуй мою праздничную настойку и тайны откроются тебе",
      choices: [
        { text: "выпить с Левом", next: 14 },
        { text: "Соврать, что у вас с Шеном важная миссия и отказаться", next: 15 }
      ]
    },
    {
      name: "Лев",
      text: "С каждым глотком перед глазами звёзд всё больше!",
      ending: true,
      endingTitle: "Вы спились и умерли от пьянки ещё в начале года, какое бесстыдство"
    },
    {
      name: "Система",
      text: "Пользователь №2, Пользователь %+7(?%, куда вы так спешите? За штрафными баллами?",
      next: 16
       
    },
    {
      name: "Шен",
      text: "Скрываюсь от преследователя и окружающих безумств",
      next: 17
       
    },
    {
      name: "Система",
      text: "От того что в кустах? Не бегите так!",
      choices: [
        { text: "Ускорить шаг", next: 19 },
        { text: "Проверить куст", next: 18 }
      ]
    },
    {
      name: "Шиан",
      text: "Поймал",
      ending: true,
      endingTitle: "Злой шиановский мув! будьте осторожны, чтобы не встретить свой конец слишком рано. В новом году могут быть большие проблемы с ментами и близкими"
    },
    {
      name: "Ал Луар",
      text: "Учитель?!", 
      next: 20
       
    },
    {
      name: "Риту",
      text: "?!", 
      next: 21
       
    },
    {
      name: "Се Аннис",
      text: "...", 
      next: 22
       
    },
    {
      name: "Риту",
      text: "Бежим!", 
      next: 23
       
    },
    {
      name: "Система",
      text: "Ученики попробовали праздничную настойку Лева, что вы предпримите?",
      choices: [
        { text: "Погнаться за Алом", next: 24 },
        { text: "За Аннис", next: 26 },
        { text: "Риту", next: 28 },
        { text: "Пойти на зов глубинной тьмы", next: 31 },
        { text: "Проигнорировать", next: 40 },
      ]
    },
    {
      name: "Система",
      text: "Дзинь-дзинь! В этой реальности нет аудифайлов, поэтому я использую свои навыки текстовой имитации звука<(￣︶￣)>", 
      next: 25
       
    },
    {
      name: "Ал",
      text: "О, это тебя",
      ending: true,
      endingTitle: "Смерть в нищите"
    },
    {
      name: "Система",
      text: "Ученица убежала слишком далеко, вам её не поймать", 
      next: 27
       
    },
    {
      name: "Се Аннис(?)",
      text: "у каждого человека в этом мире свое призвание. Кроме тебя. Ты слишком тупой для умственного труда, слишком слабый для физического и слишком криворукий для тонкой работы.",
      ending: true,
      endingTitle: "Загадочный год выдастся.. Ну вы это, старайтесь лучше"
    },
    {
      name: "Система",
      text: "Волчара преграждает вам путь!",
      choices: [
        { text: "Продолжить погоню", next: 29 },
        { text: "Погладить", next: 30 }
      ]
    },
    {
      name: "Риту",
      text: "Вот блин",
      ending: true,
      endingTitle: "Все старания были напрасны, да?"
    },
    {
      name: "Волчара",
      text: ")))",
      ending: true,
      endingTitle: "2027 год ваша прайм эра!"
    },
    {
      name: "Система",
      text: "Ошибка, сцена не найдена (31)", 
      next: 32
       
    },
    {
      name: "Ю Си",
      text: "Не ври", 
      next: 33
       
    },
    {
      name: "Рэн",
      text: "Ты что, с показа мод сбежал? Где ты взял такую стрёмную куртку?!", 
      next: 34
       
    },
    {
      name: "Ю Си",
      text: "...", 
      next: 35
       
    },
    {
      name: "Ер",
      text: "С каких пор нпс слышит систему?!", 
      next: 36
       
    },
    {
      name: "Система",
      text: "Поддаться манящему влиянию глубинной тьмы?",
      choices: [
        { text: "Да", next: 37 },
        { text: "Составить компанию Ю Си в созерцании бесконечного-вечного", next: 39 }
      ]
    },
    {
      name: "Рэн",
      text: "Совсем тупой?", 
      next: 38
       
    },
    {
      name: "Ер",
      text: "Ихихи",
      ending: true,
      endingTitle: "Страшно, не когда ты один, а когда ты два"
    },
    {
      name: "Ю Си",
      text: "Приятно",
      ending: true,
      endingTitle: "Всё будет замечательно. До первого моргания"
    },
    {
      name: "Система",
      text: "Пользователь №2, вы должны столкнуться со своими страхами", 
      next: 41

    },
    {
      name: "Шен",
      text: "Зачем..?", 
      next: 42

    },
    {
      name: "Система",
      text: "Иначе вы навсегда останетесь в этой предновогодней, совершенно унылой симуляции.", 
      next: 43

    },
    {
      name: "Система",
      text: "Надавить на Шена?",
      choices: [
        { text: "Да", next: 44 },
        { text: "Нет необходимости", next: 47 }
      ]
    },
    {
      name: "Шен",
      text: "Ладно, кыш отсюда", 
      next: 45

    },
    {
      name: "Система",
      text: "Можно было и не метлой", 
      next: 46

    },
    { name: "",
      text: "Псс, сделай вид что это было что-то крутое",
      bg: "url('assets/fin.jpg') center/cover no-repeat",
      ending: true,
      endingTitle: "Действительно счастливый год вас ждёт, мой дорогой злодей. Он будет наполнен любовью и радостью, несвершуемое всё свершается, мечты все сбываются и т.д."
    },
    {
      name: "Доместос",
      text: "Эй, я админ!",
      ending: true,
      endingTitle: "Нового года не будет."
    },


    
  ];
  
  let currentIndex = 0;
  let isTyping = false;
  let typeTimer = null;
  let fullText = "";
  
  const bgEl = document.getElementById("background");
  const nameEl = document.getElementById("character-name");
  const textEl = document.getElementById("dialog-text");
  const choicesEl = document.getElementById("choices");
  const nextBtn = document.getElementById("next-button");
  
  function typeText(text, speed = 28) {
    isTyping = true;
    fullText = text;
    textEl.textContent = "";
    let i = 0;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      textEl.textContent += fullText[i];
      i++;
      if (i >= fullText.length) {
        clearInterval(typeTimer);
        isTyping = false;
      }
    }, speed);
  }
  
  function clearChoices() {
    choicesEl.innerHTML = "";
  }
  
  function showScene(index) {
    const scene = scenes[index];
    if (!scene) {
      textEl.textContent = "Ошибка: сцена не найдена (" + index + ")";
      return;
    }
  
    currentIndex = index;
    clearChoices();
    if (scene.bg) {
        bgEl.style.background = scene.bg;
      } else {
        bgEl.style.background = "";   
      }
  
   
    nameEl.textContent = scene.name;
    typeText(scene.text);
    const charInfo = CHARACTERS[scene.name] || {};

dialogBox.style.background =
  scene.boxColor || charInfo.color || "rgba(10, 10, 20, 0.82)";


const charSrc = scene.char || charInfo.char;
if (charSrc) {
  characterEl.innerHTML = `<img src="${charSrc}" alt="${scene.name}">`;
} else {
  characterEl.innerHTML = "";
}
  
    if (scene.choices) {
      scene.choices.forEach((choice) => {
        const btn = document.createElement("button");
        btn.className = "choice-button";
        btn.textContent = choice.text;
        btn.addEventListener("click", () => {
          if (isTyping) return;
          showScene(choice.next);
        });
        choicesEl.appendChild(btn);
      });
      nextBtn.classList.add("hidden");
    } else if (scene.ending) {
      nextBtn.classList.add("hidden");
  
      const wait = setInterval(() => {
        if (!isTyping) {
          clearInterval(wait);
  
          const titleEl = document.createElement("div");
          titleEl.style.cssText = "margin-top:8px;font-weight:700;color:#ffd166;";
          titleEl.textContent = "— " + (scene.endingTitle || "Концовка") + " —";
          choicesEl.appendChild(titleEl);
  
          const restartBtn = document.createElement("button");
          restartBtn.className = "choice-button";
          restartBtn.textContent = "Начать заново";
          restartBtn.addEventListener("click", () => showScene(0));
          choicesEl.appendChild(restartBtn);
        }
      }, 100);
    } else {
      nextBtn.classList.remove("hidden");
      nextBtn.disabled = false;
      nextBtn.style.opacity = "1";
    }
  }
  
  function nextScene() {
    if (isTyping) {
      clearInterval(typeTimer);
      textEl.textContent = fullText;
      isTyping = false;
      return;
    }
  
    const scene = scenes[currentIndex];
    if (scene && typeof scene.next === "number") {
      showScene(scene.next);
    }
  }
  
  nextBtn.addEventListener("click", nextScene);
  const startScreen = document.getElementById("start-screen");
  const startButton = document.getElementById("start-button");
  
  startButton.addEventListener("click", () => {
    startScreen.classList.add("hidden");
    showScene(0);
  });
