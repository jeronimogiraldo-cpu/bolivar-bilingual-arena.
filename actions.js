(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Configuración del juego
     ------------------------------------------------------------------------ */
  const CONFIG = Object.freeze({
    TOTAL_QUESTIONS: 12,
    SECONDS_PER_QUESTION: 15,
    BASE_POINTS: 100,
    STREAK_BONUS: 25,
    TIME_BONUS_PER_SEC: 5,
    WARNING_THRESHOLD_SEC: 7,
    DANGER_THRESHOLD_SEC: 4,
    OPTION_KEYS: ["1", "2", "3", "4"],
  });

  /* ------------------------------------------------------------------------
     2. Banco de 12 preguntas bilingües (6 Idioms + 6 Vocabulario Académico)
     ------------------------------------------------------------------------ */
  const QUESTION_BANK = [
    {
      id: 1,
      category: "idiom",
      enToEs: {
        prompt: "Break the ice",
        context: "Our teacher used a quick trivia game to break the ice on the first day of class.",
        answer: "Romper el hielo",
        distractors: [
          "Arruinar una conversación",
          "Guardar un secreto",
          "Cambiar de tema bruscamente",
        ],
      },
      esToEn: {
        prompt: "Romper el hielo",
        context: "La dinámica inicial ayudó a romper el hielo entre los nuevos estudiantes.",
        answer: "Break the ice",
        distractors: [
          "Spill the beans",
          "Beat around the bush",
          "Call it a day",
        ],
      },
      explanation:
        "Significa aliviar la tensión inicial o iniciar una conversación cordial en un ambiente nuevo o formal.",
    },
    {
      id: 2,
      category: "idiom",
      enToEs: {
        prompt: "Hit the nail on the head",
        context: "Your analysis hit the nail on the head regarding the essay's main argument.",
        answer: "Dar en el clavo",
        distractors: [
          "Perder el tiempo",
          "Cometer un error obvio",
          "Exagerar un problema",
        ],
      },
      esToEn: {
        prompt: "Dar en el clavo",
        context: "Con esa hipótesis lograste dar en el clavo del experimento.",
        answer: "Hit the nail on the head",
        distractors: [
          "Miss the boat",
          "Sit on the fence",
          "Bark up the wrong tree",
        ],
      },
      explanation:
        "Expresa que alguien acertó exactamente con la causa, respuesta o idea principal de un tema.",
    },
    {
      id: 3,
      category: "idiom",
      enToEs: {
        prompt: "Bite the bullet",
        context: "I had to bite the bullet and finish the research paper before the weekend.",
        answer: "Afrontar una situación difícil con valentía",
        distractors: [
          "Evitar una responsabilidad",
          "Rendirse antes de intentar",
          "Improvisar sin preparación",
        ],
      },
      esToEn: {
        prompt: "Afrontar una situación difícil con valentía",
        context: "Decidió afrontar la exposición oral con valentía a pesar de los nervios.",
        answer: "Bite the bullet",
        distractors: [
          "Throw in the towel",
          "Pull someone's leg",
          "Jump on the bandwagon",
        ],
      },
      explanation:
        "Se usa cuando aceptas enfrentar una tarea inevitable o incómoda con determinación, sin postergarla más.",
    },
    {
      id: 4,
      category: "idiom",
      enToEs: {
        prompt: "Burn the midnight oil",
        context: "Many seniors burn the midnight oil while preparing for their final exams.",
        answer: "Estudiar o trabajar hasta muy tarde",
        distractors: [
          "Desperdiciar recursos valiosos",
          "Madrugar sin necesidad",
          "Olvidar una fecha límite",
        ],
      },
      esToEn: {
        prompt: "Estudiar o trabajar hasta muy tarde",
        context: "Tuvo que estudiar hasta muy tarde para terminar el proyecto de biología.",
        answer: "Burn the midnight oil",
        distractors: [
          "Hit the sack",
          "Under the weather",
          "Play it by ear",
        ],
      },
      explanation:
        "Alude históricamente a trabajar de noche con lámpara de aceite; hoy significa trasnochar estudiando o trabajando.",
    },
    {
      id: 5,
      category: "idiom",
      enToEs: {
        prompt: "Cut corners",
        context: "If you cut corners on your lab report, your grade will suffer.",
        answer: "Tomar atajos sacrificando la calidad",
        distractors: [
          "Seguir cada instrucción al pie de la letra",
          "Revisar dos veces un cálculo",
          "Extender el plazo de entrega",
        ],
      },
      esToEn: {
        prompt: "Tomar atajos sacrificando la calidad",
        context: "No conviene tomar atajos sacrificando la calidad en un ensayo académico.",
        answer: "Cut corners",
        distractors: [
          "Go the extra mile",
          "Get out of hand",
          "See eye to eye",
        ],
      },
      explanation:
        "Significa hacer algo de manera rápida o barata omitiendo pasos importantes, lo que reduce la calidad del resultado.",
    },
    {
      id: 6,
      category: "idiom",
      enToEs: {
        prompt: "Once in a blue moon",
        context: "Our debate coach cancels practice only once in a blue moon.",
        answer: "Muy rara vez",
        distractors: [
          "Todos los días sin falta",
          "Cada fin de semana",
          "De inmediato y sin aviso",
        ],
      },
      esToEn: {
        prompt: "Muy rara vez",
        context: "Ese tipo de eclipse total ocurre muy rara vez.",
        answer: "Once in a blue moon",
        distractors: [
          "Around the clock",
          "In the blink of an eye",
          "Every now and then",
        ],
      },
      explanation:
        "Describe un suceso poco frecuente o casi excepcional; equivale a 'casi nunca' o 'de forma muy esporádica'.",
    },
    {
      id: 7,
      category: "academic",
      enToEs: {
        prompt: "Ubiquitous",
        context: "Smartphones have become ubiquitous in modern high school classrooms.",
        answer: "Ubicuo / omnipresente",
        distractors: [
          "Obsoleto / anticuado",
          "Escaso / difícil de hallar",
          "Contradictorio / dudoso",
        ],
      },
      esToEn: {
        prompt: "Ubicuo / omnipresente",
        context: "El acceso a datos digitales es prácticamente omnipresente en la investigación actual.",
        answer: "Ubiquitous",
        distractors: [
          "Obsolete",
          "Scarce",
          "Clandestine",
        ],
      },
      explanation:
        "Adjetivo formal que describe algo que parece estar presente en todas partes al mismo tiempo.",
    },
    {
      id: 8,
      category: "academic",
      enToEs: {
        prompt: "Mitigate",
        context: "Urban trees help mitigate the impact of extreme summer heat.",
        answer: "Mitigar / atenuar",
        distractors: [
          "Agravar / empeorar",
          "Prohibir / vetar",
          "Fabricar / inventar",
        ],
      },
      esToEn: {
        prompt: "Mitigar / atenuar",
        context: "Las políticas públicas buscan mitigar los efectos del cambio climático.",
        answer: "Mitigate",
        distractors: [
          "Exacerbate",
          "Instigate",
          "Proliferate",
        ],
      },
      explanation:
        "Verbo académico que significa hacer que algo negativo, doloroso o grave sea menos intenso o dañino.",
    },
    {
      id: 9,
      category: "academic",
      enToEs: {
        prompt: "Ambiguous",
        context: "The prompt was ambiguous, so students interpreted the question differently.",
        answer: "Ambiguo / con más de un sentido",
        distractors: [
          "Explícito / totalmente claro",
          "Irrelevante / secundario",
          "Unánime / compartido",
        ],
      },
      esToEn: {
        prompt: "Ambiguo / con más de un sentido",
        context: "El contrato contenía una cláusula ambigua que generó debate.",
        answer: "Ambiguous",
        distractors: [
          "Unambiguous",
          "Concise",
          "Coherent",
        ],
      },
      explanation:
        "Indica que una frase, dato o situación admite múltiples interpretaciones y carece de precisión única.",
    },
    {
      id: 10,
      category: "academic",
      enToEs: {
        prompt: "Corroborate",
        context: "Additional lab trials were run to corroborate the initial findings.",
        answer: "Corroborar / confirmar con evidencia",
        distractors: [
          "Refutar / desmentir",
          "Omitir / pasar por alto",
          "Especular / suponer sin datos",
        ],
      },
      esToEn: {
        prompt: "Corroborar / confirmar con evidencia",
        context: "Dos fuentes independientes lograron corroborar la fecha histórica.",
        answer: "Corroborate",
        distractors: [
          "Refute",
          "Fabricate",
          "Neglect",
        ],
      },
      explanation:
        "En escritura científica y argumentativa, significa respaldar o confirmar una afirmación mediante pruebas independientes.",
    },
    {
      id: 11,
      category: "academic",
      enToEs: {
        prompt: "Ephemeral",
        context: "Social media trends are often ephemeral compared to classic literature.",
        answer: "Efímero / de muy corta duración",
        distractors: [
          "Perpetuo / permanente",
          "Complejo / intrincado",
          "Verídico / comprobable",
        ],
      },
      esToEn: {
        prompt: "Efímero / de muy corta duración",
        context: "El éxito de muchas modas digitales resulta efímero.",
        answer: "Ephemeral",
        distractors: [
          "Perpetual",
          "Resilient",
          "Substantial",
        ],
      },
      explanation:
        "Proviene del griego 'ephemeros' (de un día); califica fenómenos pasajeros que duran muy poco tiempo.",
    },
    {
      id: 12,
      category: "academic",
      enToEs: {
        prompt: "Pragmatic",
        context: "The committee took a pragmatic approach focused on realistic solutions.",
        answer: "Pragmático / orientado a resultados prácticos",
        distractors: [
          "Idealista / puramente teórico",
          "Impulsivo / sin análisis",
          "Dogmático / inflexible",
        ],
      },
      esToEn: {
        prompt: "Pragmático / orientado a resultados prácticos",
        context: "Adoptaron un enfoque pragmático para resolver el presupuesto escolar.",
        answer: "Pragmatic",
        distractors: [
          "Dogmatic",
          "Quixotic",
          "Arbitrary",
        ],
      },
      explanation:
        "Describe decisiones o posturas basadas en la utilidad práctica y en consecuencias reales más que en teorías abstractas.",
    },
  ];

  /* ------------------------------------------------------------------------
     3. Estado de la aplicación y referencias del DOM
     ------------------------------------------------------------------------ */
  const state = {
    mode: "en-es",
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    bestStreak: 0,
    categoryStats: {
      idiom: { correct: 0, total: 0 },
      academic: { correct: 0, total: 0 },
    },
    isAnswered: false,
    currentOptions: [],
    correctOptionIndex: -1,
    timerId: null,
    deadlineMs: 0,
    secondsRemaining: CONFIG.SECONDS_PER_QUESTION,
    soundEnabled: true,
  };

  const dom = {
    soundToggleBtn: document.getElementById("sound-toggle-btn"),
    soundIconOn: document.getElementById("sound-icon-on"),
    soundIconOff: document.getElementById("sound-icon-off"),
    soundToggleLabel: document.getElementById("sound-toggle-label"),

    startScreen: document.getElementById("start-screen"),
    gameScreen: document.getElementById("game-screen"),
    resultsScreen: document.getElementById("results-screen"),

    modeButtons: Array.from(document.querySelectorAll(".mode-card")),
    startBtn: document.getElementById("start-btn"),

    progressLabel: document.getElementById("progress-label"),
    progressBar: document.getElementById("progress-bar"),
    scoreCount: document.getElementById("score-count"),
    streakBadge: document.getElementById("streak-badge"),
    streakCount: document.getElementById("streak-count"),
    timerBadge: document.getElementById("timer-badge"),
    timerValue: document.getElementById("timer-value"),
    timerBar: document.getElementById("timer-bar"),

    questionCategory: document.getElementById("question-category"),
    questionDirection: document.getElementById("question-direction"),
    questionPrompt: document.getElementById("question-prompt"),
    questionContext: document.getElementById("question-context"),
    optionsGrid: document.getElementById("options-grid"),

    feedbackPanel: document.getElementById("feedback-panel"),
    feedbackStatus: document.getElementById("feedback-status"),
    feedbackExplanation: document.getElementById("feedback-explanation"),
    nextBtn: document.getElementById("next-btn"),

    finalModePill: document.getElementById("final-mode-pill"),
    resultsRank: document.getElementById("results-rank"),
    resultsSubtitle: document.getElementById("results-subtitle"),
    finalCorrect: document.getElementById("final-correct"),
    finalScore: document.getElementById("final-score"),
    finalBestStreak: document.getElementById("final-best-streak"),
    finalAccuracy: document.getElementById("final-accuracy"),
    idiomsStat: document.getElementById("idioms-stat"),
    academicStat: document.getElementById("academic-stat"),
    restartBtn: document.getElementById("restart-btn"),
    changeModeBtn: document.getElementById("change-mode-btn"),
  };

  /* ------------------------------------------------------------------------
     4. Motor de efectos de sonido (Web Audio API sin archivos externos)
     ------------------------------------------------------------------------ */
  const SoundEngine = (() => {
    let audioCtx = null;

    function getContext() {
      if (!state.soundEnabled) {
        return null;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        return null;
      }
      if (!audioCtx) {
        audioCtx = new AudioCtx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function scheduleTone(ctx, {
      freq,
      endFreq = freq,
      type = "sine",
      startOffset = 0,
      duration = 0.14,
      gainPeak = 0.14,
    }) {
      const startTime = ctx.currentTime + startOffset;
      const stopTime = startTime + duration;
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(freq, startTime);
      if (endFreq !== freq) {
        oscillator.frequency.exponentialRampToValueAtTime(
          Math.max(20, endFreq),
          stopTime
        );
      }

      gainNode.gain.setValueAtTime(0.0001, startTime);
      gainNode.gain.linearRampToValueAtTime(gainPeak, startTime + 0.015);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, stopTime);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(startTime);
      oscillator.stop(stopTime + 0.02);
    }

    function playCorrect(streak) {
      const ctx = getContext();
      if (!ctx) {
        return;
      }
      const semitoneShift = Math.min(Math.max(0, streak - 1), 4);
      const multiplier = Math.pow(2, semitoneShift / 12);
      scheduleTone(ctx, {
        freq: 523.25 * multiplier,
        type: "sine",
        startOffset: 0,
        duration: 0.12,
        gainPeak: 0.15,
      });
      scheduleTone(ctx, {
        freq: 659.25 * multiplier,
        type: "triangle",
        startOffset: 0.08,
        duration: 0.18,
        gainPeak: 0.14,
      });
    }

    function playWrong() {
      const ctx = getContext();
      if (!ctx) {
        return;
      }
      scheduleTone(ctx, {
        freq: 233.08,
        endFreq: 196,
        type: "triangle",
        startOffset: 0,
        duration: 0.14,
        gainPeak: 0.16,
      });
      scheduleTone(ctx, {
        freq: 174.61,
        endFreq: 138.59,
        type: "triangle",
        startOffset: 0.11,
        duration: 0.22,
        gainPeak: 0.15,
      });
    }

    function playTimeout() {
      const ctx = getContext();
      if (!ctx) {
        return;
      }
      const notes = [440, 349.23, 220];
      notes.forEach((freq, index) => {
        scheduleTone(ctx, {
          freq,
          type: "sawtooth",
          startOffset: index * 0.11,
          duration: 0.1,
          gainPeak: 0.08,
        });
      });
    }

    function playVictory() {
      const ctx = getContext();
      if (!ctx) {
        return;
      }
      const fanfare = [
        { freq: 523.25, offset: 0, duration: 0.14, gain: 0.14 },
        { freq: 659.25, offset: 0.1, duration: 0.14, gain: 0.14 },
        { freq: 783.99, offset: 0.2, duration: 0.16, gain: 0.15 },
        { freq: 1046.5, offset: 0.31, duration: 0.38, gain: 0.17 },
      ];
      fanfare.forEach((note) => {
        scheduleTone(ctx, {
          freq: note.freq,
          type: "triangle",
          startOffset: note.offset,
          duration: note.duration,
          gainPeak: note.gain,
        });
      });
    }

    function playToggleOn() {
      const ctx = getContext();
      if (!ctx) {
        return;
      }
      scheduleTone(ctx, {
        freq: 587.33,
        endFreq: 880,
        type: "sine",
        startOffset: 0,
        duration: 0.1,
        gainPeak: 0.1,
      });
    }

    return {
      playCorrect,
      playWrong,
      playTimeout,
      playVictory,
      playToggleOn,
    };
  })();

  /* ------------------------------------------------------------------------
     5. Utilidades puras
     ------------------------------------------------------------------------ */
  function shuffleArray(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getModeLabel(mode) {
    return mode === "en-es" ? "EN → ES" : "ES → EN";
  }

  function getQuestionVariant(question, mode) {
    return mode === "en-es" ? question.enToEs : question.esToEn;
  }

  function getRankProfile(correctCount, totalCount) {
    const ratio = totalCount > 0 ? correctCount / totalCount : 0;
    if (ratio >= 0.9) {
      return {
        rank: "Bilingual Grandmaster",
        subtitle: "Dominio sobresaliente de idioms y vocabulario académico de nivel universitario.",
      };
    }
    if (ratio >= 0.75) {
      return {
        rank: "Honors Scholar",
        subtitle: "Excelente agilidad bilingüe bajo presión. ¡Muy cerca de la perfección!",
      };
    }
    if (ratio >= 0.5) {
      return {
        rank: "Rising Linguist",
        subtitle: "Buena base bilingüe. Repasa las explicaciones para afianzar expresiones clave.",
      };
    }
    return {
      rank: "Arena Challenger",
      subtitle: "Gran primer paso. Vuelve a intentarlo para mejorar tu precisión y racha.",
    };
  }

  /* ------------------------------------------------------------------------
     5. Control de vistas y temporizador
     ------------------------------------------------------------------------ */
  function showScreen(activeScreen) {
    dom.startScreen.hidden = activeScreen !== dom.startScreen;
    dom.gameScreen.hidden = activeScreen !== dom.gameScreen;
    dom.resultsScreen.hidden = activeScreen !== dom.resultsScreen;
  }

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerVisuals(remainingMs) {
    const totalMs = CONFIG.SECONDS_PER_QUESTION * 1000;
    const clampedMs = Math.max(0, remainingMs);
    const seconds = Math.ceil(clampedMs / 1000);
    const percent = (clampedMs / totalMs) * 100;

    state.secondsRemaining = seconds;
    dom.timerValue.textContent = `${seconds}s`;
    dom.timerBar.style.width = `${percent.toFixed(1)}%`;

    const isDanger = seconds <= CONFIG.DANGER_THRESHOLD_SEC;
    const isWarning = !isDanger && seconds <= CONFIG.WARNING_THRESHOLD_SEC;

    dom.timerBadge.classList.toggle("is-danger", isDanger);
    dom.timerBadge.classList.toggle("is-warning", isWarning);
    dom.timerBar.classList.toggle("is-danger", isDanger);
    dom.timerBar.classList.toggle("is-warning", isWarning);
  }

  function startTimer() {
    stopTimer();
    const totalMs = CONFIG.SECONDS_PER_QUESTION * 1000;
    state.deadlineMs = Date.now() + totalMs;
    updateTimerVisuals(totalMs);

    state.timerId = window.setInterval(() => {
      const remainingMs = state.deadlineMs - Date.now();
      if (remainingMs <= 0) {
        updateTimerVisuals(0);
        stopTimer();
        handleTimeout();
        return;
      }
      updateTimerVisuals(remainingMs);
    }, 100);
  }

  /* ------------------------------------------------------------------------
     6. Motor de juego y renderizado
     ------------------------------------------------------------------------ */
  function selectMode(mode) {
    state.mode = mode;
    dom.modeButtons.forEach((button) => {
      const isSelected = button.dataset.mode === mode;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-checked", String(isSelected));
    });
  }

  function updateHud() {
    const questionNumber = state.currentIndex + 1;
    const total = state.questions.length;

    dom.progressLabel.textContent = `Pregunta ${questionNumber} / ${total}`;
    dom.progressBar.style.width = `${(questionNumber / total) * 100}%`;
    dom.scoreCount.textContent = state.score.toLocaleString("es-CO");
    dom.streakCount.textContent = String(state.streak);
    dom.streakBadge.classList.toggle("is-hot", state.streak >= 2);
  }

  function pulseStreakBadge() {
    dom.streakBadge.classList.remove("is-bump");
    // Reflujo intencional para reiniciar la transición de pulso cuando sube la racha.
    void dom.streakBadge.offsetWidth;
    dom.streakBadge.classList.add("is-bump");
    window.setTimeout(() => {
      dom.streakBadge.classList.remove("is-bump");
    }, 220);
  }

  function renderQuestion() {
    const question = state.questions[state.currentIndex];
    const variant = getQuestionVariant(question, state.mode);
    const isIdiom = question.category === "idiom";

    state.isAnswered = false;
    dom.feedbackPanel.hidden = true;
    dom.feedbackPanel.classList.remove("is-correct", "is-wrong");

    dom.questionCategory.textContent = isIdiom
      ? "Expresión Idiomática"
      : "Vocabulario Académico";
    dom.questionCategory.className = `pill ${isIdiom ? "pill--idiom" : "pill--academic"}`;
    dom.questionDirection.textContent = getModeLabel(state.mode);
    dom.questionPrompt.textContent = variant.prompt;
    dom.questionContext.textContent = `"${variant.context}"`;

    const mixedOptions = shuffleArray([variant.answer, ...variant.distractors]);
    state.currentOptions = mixedOptions;
    state.correctOptionIndex = mixedOptions.indexOf(variant.answer);

    dom.optionsGrid.replaceChildren();
    mixedOptions.forEach((optionText, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "option-btn";
      button.dataset.index = String(index);

      const keyBadge = document.createElement("span");
      keyBadge.className = "option-key";
      keyBadge.textContent = CONFIG.OPTION_KEYS[index];

      const labelSpan = document.createElement("span");
      labelSpan.className = "option-text";
      labelSpan.textContent = optionText;

      button.append(keyBadge, labelSpan);
      button.addEventListener("click", () => handleAnswer(index));
      dom.optionsGrid.appendChild(button);
    });

    updateHud();
    startTimer();
  }

  function revealFeedback(isCorrect, statusTitle, explanationText) {
    const optionButtons = Array.from(dom.optionsGrid.querySelectorAll(".option-btn"));
    optionButtons.forEach((button, index) => {
      button.disabled = true;
      if (index === state.correctOptionIndex) {
        button.classList.add("is-correct");
      } else if (!button.classList.contains("is-wrong")) {
        button.classList.add("is-dimmed");
      }
    });

    const isLastQuestion = state.currentIndex >= state.questions.length - 1;
    dom.nextBtn.textContent = isLastQuestion ? "Ver resultados →" : "Siguiente pregunta →";

    dom.feedbackStatus.textContent = statusTitle;
    dom.feedbackExplanation.textContent = explanationText;
    dom.feedbackPanel.classList.toggle("is-correct", isCorrect);
    dom.feedbackPanel.classList.toggle("is-wrong", !isCorrect);
    dom.feedbackPanel.hidden = false;
  }

  function handleAnswer(selectedIndex) {
    if (state.isAnswered) {
      return;
    }

    state.isAnswered = true;
    stopTimer();

    const question = state.questions[state.currentIndex];
    const variant = getQuestionVariant(question, state.mode);
    const isCorrect = selectedIndex === state.correctOptionIndex;
    const optionButtons = Array.from(dom.optionsGrid.querySelectorAll(".option-btn"));

    if (isCorrect) {
      state.correctCount += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.categoryStats[question.category].correct += 1;

      const streakBonus = (state.streak - 1) * CONFIG.STREAK_BONUS;
      const speedBonus = state.secondsRemaining * CONFIG.TIME_BONUS_PER_SEC;
      const earnedPoints = CONFIG.BASE_POINTS + streakBonus + speedBonus;
      state.score += earnedPoints;

      updateHud();
      pulseStreakBadge();
      SoundEngine.playCorrect(state.streak);
      revealFeedback(
        true,
        `¡Correcto! +${earnedPoints} pts`,
        question.explanation
      );
    } else {
      state.streak = 0;
      if (optionButtons[selectedIndex]) {
        optionButtons[selectedIndex].classList.add("is-wrong");
      }
      updateHud();
      SoundEngine.playWrong();
      revealFeedback(
        false,
        `Incorrecto · Respuesta correcta: "${variant.answer}"`,
        question.explanation
      );
    }
  }

  function handleTimeout() {
    if (state.isAnswered) {
      return;
    }

    state.isAnswered = true;
    state.streak = 0;

    const question = state.questions[state.currentIndex];
    const variant = getQuestionVariant(question, state.mode);

    updateHud();
    SoundEngine.playTimeout();
    revealFeedback(
      false,
      `¡Tiempo agotado! Respuesta correcta: "${variant.answer}"`,
      question.explanation
    );
  }

  function advanceQuestion() {
    if (!state.isAnswered) {
      return;
    }

    if (state.currentIndex < state.questions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
      return;
    }

    renderResults();
  }

  function renderResults() {
    stopTimer();
    const total = state.questions.length;
    const accuracy = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
    const profile = getRankProfile(state.correctCount, total);

    dom.finalModePill.textContent = `Modo: ${getModeLabel(state.mode)}`;
    dom.resultsRank.textContent = profile.rank;
    dom.resultsSubtitle.textContent = profile.subtitle;
    dom.finalCorrect.textContent = `${state.correctCount} / ${total}`;
    dom.finalScore.textContent = state.score.toLocaleString("es-CO");
    dom.finalBestStreak.textContent = String(state.bestStreak);
    dom.finalAccuracy.textContent = `${accuracy}%`;

    const idioms = state.categoryStats.idiom;
    const academic = state.categoryStats.academic;
    dom.idiomsStat.textContent = `${idioms.correct} / ${idioms.total}`;
    dom.academicStat.textContent = `${academic.correct} / ${academic.total}`;

    showScreen(dom.resultsScreen);

    if (total > 0 && state.correctCount >= Math.ceil(total / 2)) {
      SoundEngine.playVictory();
    }
  }

  function startGame() {
    stopTimer();
    state.questions = shuffleArray(QUESTION_BANK).slice(0, CONFIG.TOTAL_QUESTIONS);
    state.currentIndex = 0;
    state.score = 0;
    state.correctCount = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.categoryStats = {
      idiom: {
        correct: 0,
        total: state.questions.filter((q) => q.category === "idiom").length,
      },
      academic: {
        correct: 0,
        total: state.questions.filter((q) => q.category === "academic").length,
      },
    };

    showScreen(dom.gameScreen);
    renderQuestion();
  }

  function returnToStart() {
    stopTimer();
    showScreen(dom.startScreen);
  }

  function updateSoundToggleUI() {
    const enabled = state.soundEnabled;
    dom.soundToggleBtn.classList.toggle("is-muted", !enabled);
    dom.soundToggleBtn.setAttribute("aria-pressed", String(enabled));
    dom.soundToggleBtn.setAttribute(
      "aria-label",
      enabled ? "Silenciar efectos de sonido" : "Activar efectos de sonido"
    );
    dom.soundToggleBtn.title = enabled ? "Sonido activado" : "Sonido silenciado";
    dom.soundIconOn.hidden = !enabled;
    dom.soundIconOff.hidden = enabled;
    dom.soundToggleLabel.textContent = enabled ? "Sonido" : "Silencio";
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    try {
      window.localStorage.setItem("bolivarArenaSound", state.soundEnabled ? "on" : "off");
    } catch (_) {
      // Ignorar si localStorage no está disponible.
    }
    updateSoundToggleUI();
    if (state.soundEnabled) {
      SoundEngine.playToggleOn();
    }
  }

  function loadSoundPreference() {
    try {
      const saved = window.localStorage.getItem("bolivarArenaSound");
      if (saved === "off") {
        state.soundEnabled = false;
      }
    } catch (_) {
      // Mantener sonido activado por defecto.
    }
    updateSoundToggleUI();
  }

  /* ------------------------------------------------------------------------
     8. Eventos e inicialización
     ------------------------------------------------------------------------ */
  function bindEvents() {
    dom.soundToggleBtn.addEventListener("click", toggleSound);

    dom.modeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectMode(button.dataset.mode);
      });
    });

    dom.startBtn.addEventListener("click", startGame);
    dom.nextBtn.addEventListener("click", advanceQuestion);
    dom.restartBtn.addEventListener("click", startGame);
    dom.changeModeBtn.addEventListener("click", returnToStart);

    document.addEventListener("keydown", (event) => {
      if (dom.gameScreen.hidden) {
        return;
      }

      if (!state.isAnswered) {
        const keyIndex = CONFIG.OPTION_KEYS.indexOf(event.key);
        if (keyIndex !== -1 && keyIndex < state.currentOptions.length) {
          event.preventDefault();
          handleAnswer(keyIndex);
        }
        return;
      }

      if ((event.key === "Enter" || event.key === " ") && event.target !== dom.nextBtn) {
        event.preventDefault();
        advanceQuestion();
      }
    });
  }

  function init() {
    loadSoundPreference();
    selectMode(state.mode);
    bindEvents();
    showScreen(dom.startScreen);
  }

  init();
})();
