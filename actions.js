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

  const I18N = Object.freeze({
    es: {
      docTitle: "Bolívar Bilingual Arena — Edición High School",
      brandKicker: "Reto Bilingüe High School",
      langGroupAria: "Idioma de la interfaz",
      soundOnLabel: "Sonido",
      soundOffLabel: "Silencio",
      soundOnTitle: "Sonido activado",
      soundOffTitle: "Sonido silenciado",
      soundOnAria: "Silenciar efectos de sonido",
      soundOffAria: "Activar efectos de sonido",
      heroBadge: "Edición Académica · EN ↔ ES",
      heroHeading: "Pon a prueba tu agilidad bilingüe bajo presión.",
      heroDescLead: "Domina",
      heroDescIdioms: "expresiones idiomáticas (idioms)",
      heroDescAnd: "y",
      heroDescAcademic: "vocabulario académico avanzado",
      heroDescTail: "en 12 rondas de alta velocidad.",
      specsAria: "Reglas del juego",
      specQuestions: "Preguntas",
      specPerRound: "Por reto",
      specCategories: "Idioms & Académico",
      modeLabel: "Selecciona la dirección de traducción",
      modeEnEsName: "Inglés a Español",
      modeEnEsHint: "Lee en inglés, elige el equivalente exacto en español.",
      modeEsEnName: "Español a Inglés",
      modeEsEnHint: "Lee en español, identifica el idiom o término en inglés.",
      startBtn: "Iniciar Arena",
      tipPrefix: "Atajos: teclas",
      tipMiddle: "para responder ·",
      tipSuffix: "para avanzar",
      gameAria: "Arena de preguntas",
      optionsAria: "Opciones de respuesta",
      scoreLabel: "Puntos:",
      streakLabel: "Racha",
      streakTitle: "Racha de aciertos consecutivos",
      timerLabel: "Tiempo",
      timerTitle: "Tiempo restante",
      categoryIdiom: "Expresión Idiomática",
      categoryAcademic: "Vocabulario Académico",
      nextQuestion: "Siguiente pregunta →",
      viewResults: "Ver resultados →",
      statCorrect: "Aciertos",
      statScore: "Puntaje Total",
      statBestStreak: "Mejor Racha",
      statAccuracy: "Precisión",
      breakdownIdioms: "Expresiones Idiomáticas (Idioms)",
      breakdownAcademic: "Vocabulario Académico Avanzado",
      restartBtn: "Jugar de nuevo ↻",
      changeModeBtn: "Cambiar modo",
      progressLabel: (current, total) => `Pregunta ${current} / ${total}`,
      timerAria: (seconds) => `Tiempo restante: ${seconds} segundos`,
      feedbackCorrect: (points) => `¡Correcto! +${points} pts`,
      feedbackWrong: (answer) => `Incorrecto · Respuesta correcta: "${answer}"`,
      feedbackTimeout: (answer) => `¡Tiempo agotado! Respuesta correcta: "${answer}"`,
      finalMode: (modeLabel) => `Modo: ${modeLabel}`,
      ranks: {
        grandmaster: {
          rank: "Bilingual Grandmaster",
          subtitle: "Dominio sobresaliente de idioms y vocabulario académico de nivel universitario.",
        },
        scholar: {
          rank: "Honors Scholar",
          subtitle: "Excelente agilidad bilingüe bajo presión. ¡Muy cerca de la perfección!",
        },
        linguist: {
          rank: "Rising Linguist",
          subtitle: "Buena base bilingüe. Repasa las explicaciones para afianzar expresiones clave.",
        },
        challenger: {
          rank: "Arena Challenger",
          subtitle: "Gran primer paso. Vuelve a intentarlo para mejorar tu precisión y racha.",
        },
      },
    },
    en: {
      docTitle: "Bolívar Bilingual Arena — High School Edition",
      brandKicker: "High School Bilingual Challenge",
      langGroupAria: "Interface language",
      soundOnLabel: "Sound",
      soundOffLabel: "Muted",
      soundOnTitle: "Sound enabled",
      soundOffTitle: "Sound muted",
      soundOnAria: "Mute sound effects",
      soundOffAria: "Enable sound effects",
      heroBadge: "Academic Edition · EN ↔ ES",
      heroHeading: "Put your bilingual agility to the test under pressure.",
      heroDescLead: "Master",
      heroDescIdioms: "idiomatic expressions (idioms)",
      heroDescAnd: "and",
      heroDescAcademic: "advanced academic vocabulary",
      heroDescTail: "across 12 fast-paced rounds.",
      specsAria: "Game rules",
      specQuestions: "Questions",
      specPerRound: "Per round",
      specCategories: "Idioms & Academic",
      modeLabel: "Select translation direction",
      modeEnEsName: "English to Spanish",
      modeEnEsHint: "Read in English, choose the exact Spanish equivalent.",
      modeEsEnName: "Spanish to English",
      modeEsEnHint: "Read in Spanish, identify the English idiom or term.",
      startBtn: "Start Arena",
      tipPrefix: "Shortcuts: keys",
      tipMiddle: "to answer ·",
      tipSuffix: "to continue",
      gameAria: "Question arena",
      optionsAria: "Answer choices",
      scoreLabel: "Score:",
      streakLabel: "Streak",
      streakTitle: "Consecutive correct answers streak",
      timerLabel: "Time",
      timerTitle: "Time remaining",
      categoryIdiom: "Idiomatic Expression",
      categoryAcademic: "Academic Vocabulary",
      nextQuestion: "Next question →",
      viewResults: "View results →",
      statCorrect: "Correct",
      statScore: "Total Score",
      statBestStreak: "Best Streak",
      statAccuracy: "Accuracy",
      breakdownIdioms: "Idiomatic Expressions (Idioms)",
      breakdownAcademic: "Advanced Academic Vocabulary",
      restartBtn: "Play again ↻",
      changeModeBtn: "Change mode",
      progressLabel: (current, total) => `Question ${current} / ${total}`,
      timerAria: (seconds) => `Time remaining: ${seconds} seconds`,
      feedbackCorrect: (points) => `Correct! +${points} pts`,
      feedbackWrong: (answer) => `Incorrect · Correct answer: "${answer}"`,
      feedbackTimeout: (answer) => `Time's up! Correct answer: "${answer}"`,
      finalMode: (modeLabel) => `Mode: ${modeLabel}`,
      ranks: {
        grandmaster: {
          rank: "Bilingual Grandmaster",
          subtitle: "Outstanding command of idioms and college-level academic vocabulary.",
        },
        scholar: {
          rank: "Honors Scholar",
          subtitle: "Excellent bilingual agility under pressure. So close to perfection!",
        },
        linguist: {
          rank: "Rising Linguist",
          subtitle: "Solid bilingual foundation. Review the explanations to lock in key expressions.",
        },
        challenger: {
          rank: "Arena Challenger",
          subtitle: "Great first run. Play again to sharpen your accuracy and streak.",
        },
      },
    },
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
      explanationEn:
        "Means easing initial tension or starting a friendly conversation in a new or formal setting.",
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
      explanationEn:
        "Expresses that someone identified the exact cause, answer, or core point of an issue.",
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
      explanationEn:
        "Used when you decide to face an unavoidable or tough task with courage instead of putting it off.",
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
      explanationEn:
        "Historically refers to working by an oil lamp at night; today it means staying up late studying or working.",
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
      explanationEn:
        "Means doing something quickly or cheaply by skipping essential steps, which lowers the quality of the outcome.",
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
      explanationEn:
        "Describes a rare or exceptional event that happens very infrequently.",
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
      explanationEn:
        "A formal adjective describing something that seems to be present everywhere at once.",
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
      explanationEn:
        "An academic verb meaning to make something harmful, severe, or painful less intense.",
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
      explanationEn:
        "Indicates that a phrase, piece of data, or situation is open to more than one interpretation.",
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
      explanationEn:
        "In scientific and argumentative writing, means confirming or supporting a claim with independent evidence.",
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
      explanationEn:
        "Derived from Greek 'ephemeros' (lasting a day); describes short-lived, fleeting phenomena.",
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
      explanationEn:
        "Describes decisions or approaches based on practical usefulness and real-world results rather than abstract theory.",
    },
  ];

  /* ------------------------------------------------------------------------
     3. Estado de la aplicación y referencias del DOM
     ------------------------------------------------------------------------ */
  const state = {
    uiLang: "es",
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
    lastOutcome: null,
    currentOptions: [],
    correctOptionIndex: -1,
    timerId: null,
    deadlineMs: 0,
    secondsRemaining: CONFIG.SECONDS_PER_QUESTION,
    soundEnabled: true,
  };

  const dom = {
    langToggle: document.getElementById("lang-toggle"),
    langButtons: Array.from(document.querySelectorAll(".lang-btn")),
    i18nNodes: Array.from(document.querySelectorAll("[data-i18n]")),

    soundToggleBtn: document.getElementById("sound-toggle-btn"),
    soundIconOn: document.getElementById("sound-icon-on"),
    soundIconOff: document.getElementById("sound-icon-off"),
    soundToggleLabel: document.getElementById("sound-toggle-label"),

    startScreen: document.getElementById("start-screen"),
    gameScreen: document.getElementById("game-screen"),
    resultsScreen: document.getElementById("results-screen"),

    specsStrip: document.getElementById("specs-strip"),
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
    const dict = getDict();
    const ratio = totalCount > 0 ? correctCount / totalCount : 0;
    if (ratio >= 0.9) {
      return dict.ranks.grandmaster;
    }
    if (ratio >= 0.75) {
      return dict.ranks.scholar;
    }
    if (ratio >= 0.5) {
      return dict.ranks.linguist;
    }
    return dict.ranks.challenger;
  }

  function getDict() {
    return I18N[state.uiLang] || I18N.es;
  }

  function getNumberLocale() {
    return state.uiLang === "en" ? "en-US" : "es-CO";
  }

  function getQuestionExplanation(question) {
    return state.uiLang === "en" ? question.explanationEn : question.explanation;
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

    const dict = getDict();
    state.secondsRemaining = seconds;
    dom.timerValue.textContent = `${seconds}s`;
    dom.timerBadge.setAttribute("aria-label", dict.timerAria(seconds));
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
    const dict = getDict();
    const questionNumber = state.currentIndex + 1;
    const total = state.questions.length;

    dom.progressLabel.textContent = dict.progressLabel(questionNumber, total);
    dom.progressBar.style.width = `${(questionNumber / total) * 100}%`;
    dom.scoreCount.textContent = state.score.toLocaleString(getNumberLocale());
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

  function updateQuestionCategoryBadge(question) {
    const dict = getDict();
    const isIdiom = question.category === "idiom";
    dom.questionCategory.textContent = isIdiom ? dict.categoryIdiom : dict.categoryAcademic;
    dom.questionCategory.className = `pill ${isIdiom ? "pill--idiom" : "pill--academic"}`;
  }

  function renderQuestion() {
    const question = state.questions[state.currentIndex];
    const variant = getQuestionVariant(question, state.mode);

    state.isAnswered = false;
    state.lastOutcome = null;
    dom.feedbackPanel.hidden = true;
    dom.feedbackPanel.classList.remove("is-correct", "is-wrong");

    updateQuestionCategoryBadge(question);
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

  function updateFeedbackTexts() {
    if (!state.isAnswered || !state.lastOutcome || !state.questions.length) {
      return;
    }

    const dict = getDict();
    const question = state.questions[state.currentIndex];
    const variant = getQuestionVariant(question, state.mode);
    const isLastQuestion = state.currentIndex >= state.questions.length - 1;

    dom.nextBtn.textContent = isLastQuestion ? dict.viewResults : dict.nextQuestion;

    if (state.lastOutcome.type === "correct") {
      dom.feedbackStatus.textContent = dict.feedbackCorrect(state.lastOutcome.earnedPoints);
    } else if (state.lastOutcome.type === "timeout") {
      dom.feedbackStatus.textContent = dict.feedbackTimeout(variant.answer);
    } else {
      dom.feedbackStatus.textContent = dict.feedbackWrong(variant.answer);
    }

    dom.feedbackExplanation.textContent = getQuestionExplanation(question);
  }

  function revealFeedback(isCorrect) {
    const optionButtons = Array.from(dom.optionsGrid.querySelectorAll(".option-btn"));
    optionButtons.forEach((button, index) => {
      button.disabled = true;
      if (index === state.correctOptionIndex) {
        button.classList.add("is-correct");
      } else if (!button.classList.contains("is-wrong")) {
        button.classList.add("is-dimmed");
      }
    });

    updateFeedbackTexts();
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
      state.lastOutcome = { type: "correct", earnedPoints };

      updateHud();
      pulseStreakBadge();
      SoundEngine.playCorrect(state.streak);
      revealFeedback(true);
    } else {
      state.streak = 0;
      state.lastOutcome = { type: "wrong", earnedPoints: 0 };
      if (optionButtons[selectedIndex]) {
        optionButtons[selectedIndex].classList.add("is-wrong");
      }
      updateHud();
      SoundEngine.playWrong();
      revealFeedback(false);
    }
  }

  function handleTimeout() {
    if (state.isAnswered) {
      return;
    }

    state.isAnswered = true;
    state.streak = 0;
    state.lastOutcome = { type: "timeout", earnedPoints: 0 };

    updateHud();
    SoundEngine.playTimeout();
    revealFeedback(false);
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

  function updateResultsUI() {
    const dict = getDict();
    const total = state.questions.length;
    const accuracy = total > 0 ? Math.round((state.correctCount / total) * 100) : 0;
    const profile = getRankProfile(state.correctCount, total);

    dom.finalModePill.textContent = dict.finalMode(getModeLabel(state.mode));
    dom.resultsRank.textContent = profile.rank;
    dom.resultsSubtitle.textContent = profile.subtitle;
    dom.finalCorrect.textContent = `${state.correctCount} / ${total}`;
    dom.finalScore.textContent = state.score.toLocaleString(getNumberLocale());
    dom.finalBestStreak.textContent = String(state.bestStreak);
    dom.finalAccuracy.textContent = `${accuracy}%`;

    const idioms = state.categoryStats.idiom;
    const academic = state.categoryStats.academic;
    dom.idiomsStat.textContent = `${idioms.correct} / ${idioms.total}`;
    dom.academicStat.textContent = `${academic.correct} / ${academic.total}`;
  }

  function renderResults() {
    stopTimer();
    const total = state.questions.length;
    updateResultsUI();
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
    const dict = getDict();
    const enabled = state.soundEnabled;
    dom.soundToggleBtn.classList.toggle("is-muted", !enabled);
    dom.soundToggleBtn.setAttribute("aria-pressed", String(enabled));
    dom.soundToggleBtn.setAttribute(
      "aria-label",
      enabled ? dict.soundOnAria : dict.soundOffAria
    );
    dom.soundToggleBtn.title = enabled ? dict.soundOnTitle : dict.soundOffTitle;
    dom.soundIconOn.hidden = !enabled;
    dom.soundIconOff.hidden = enabled;
    dom.soundToggleLabel.textContent = enabled ? dict.soundOnLabel : dict.soundOffLabel;
  }

  function applyLanguage() {
    const dict = getDict();
    document.documentElement.lang = state.uiLang;
    document.title = dict.docTitle;

    dom.langButtons.forEach((button) => {
      const isActive = button.dataset.lang === state.uiLang;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    dom.langToggle.setAttribute("aria-label", dict.langGroupAria);
    dom.specsStrip.setAttribute("aria-label", dict.specsAria);
    dom.gameScreen.setAttribute("aria-label", dict.gameAria);
    dom.optionsGrid.setAttribute("aria-label", dict.optionsAria);
    dom.streakBadge.title = dict.streakTitle;
    dom.timerBadge.title = dict.timerTitle;
    dom.timerBadge.setAttribute("aria-label", dict.timerAria(state.secondsRemaining));

    dom.i18nNodes.forEach((node) => {
      const key = node.dataset.i18n;
      if (typeof dict[key] === "string") {
        node.textContent = dict[key];
      }
    });

    updateSoundToggleUI();

    if (!dom.gameScreen.hidden && state.questions.length > 0) {
      updateHud();
      updateQuestionCategoryBadge(state.questions[state.currentIndex]);
      updateFeedbackTexts();
    }

    if (!dom.resultsScreen.hidden && state.questions.length > 0) {
      updateResultsUI();
    }
  }

  function setLanguage(lang) {
    if (!I18N[lang] || state.uiLang === lang) {
      return;
    }
    state.uiLang = lang;
    try {
      window.localStorage.setItem("bolivarArenaLang", lang);
    } catch (_) {
      // Ignorar si localStorage no está disponible.
    }
    applyLanguage();
  }

  function loadLanguagePreference() {
    try {
      const saved = window.localStorage.getItem("bolivarArenaLang");
      if (saved && I18N[saved]) {
        state.uiLang = saved;
      }
    } catch (_) {
      // Mantener español por defecto.
    }
    applyLanguage();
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
    dom.langButtons.forEach((button) => {
      button.addEventListener("click", () => {
        setLanguage(button.dataset.lang);
      });
    });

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
    loadLanguagePreference();
    selectMode(state.mode);
    bindEvents();
    showScreen(dom.startScreen);
  }

  init();
})();
