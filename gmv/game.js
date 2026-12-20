const CHARACTERS = {
    "Шен": {
      char: "assets/shen.png",
      color: "rgba(0, 0, 0, 0.85)"
    },
    "Система": {
      char: "",
      color: "rgba(67, 255, 255, 0.85)"
    },
    "Муан": {
      char: "assets/muan.png",
      color: "rgba(0, 0, 0, 0.85)"
    },
    "Доместос": {
      char: "assets/dom.png",
      color: "rgba(0, 0, 0, 0.85)"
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
        { text: "подыграпть системе", next: 2 }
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
      endingTitle: "В новом 2027 годы вы побываете во многих загадочных местах.. например на даче"
    },
    {
      name: "Система",
      text: "Уходя, вы встретили пользователя №1",
      ending: true,
      endingTitle: "тут буде прода это не конец"
    }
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
