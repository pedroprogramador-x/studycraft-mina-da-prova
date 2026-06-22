(() => {
  "use strict";

  const GAME_LENGTH = 10;
  const FINAL_EXAM_LENGTH = 20;
  const STARTING_LIVES = 3;
  const BOSS_MAX_HEALTH = 3;
  const BOSS_QUESTION_LIMIT = BOSS_MAX_HEALTH + STARTING_LIVES - 1;
  const PROGRESS_STORAGE_KEY = "studycraft-progress-v1";
  const RESOURCE_KEYS = ["wood", "iron", "diamond"];
  const TRACKED_MODES = ["mine", "cup", "shooter", "final"];
  const QUESTION_HISTORY_MODES = ["mine", "boss", "cup", "shooter", "review", "final"];
  const QUESTION_HISTORY_LIMITS = {
    mine: 50,
    boss: 50,
    cup: 50,
    shooter: 50,
    review: 50,
    final: 100
  };

  const REWARDS = {
    "fácil": { xp: 10, resource: "wood", label: "madeira", icon: "🪵", className: "easy" },
    "média": { xp: 20, resource: "iron", label: "ferro", icon: "⛓️", className: "medium" },
    "difícil": { xp: 30, resource: "diamond", label: "diamante", icon: "💎", className: "hard" }
  };

  const BOSS_NAMES = {
    "Banco de Dados": "Guardião das Chaves Primárias",
    "Estrutura de Dados": "Dragão dos Algoritmos",
    "Arquitetura de Sistemas": "Titã dos Componentes",
    "Engenharia de Usabilidade": "Monstro da Interface Confusa",
    "Comportamento Organizacional": "Chefe do Caos Corporativo"
  };

  const SHOOTER_ENEMIES = [
    { name: "Bug Conceitual", icon: "◈", maxHealth: 1 },
    { name: "Erro de Prova", icon: "⚠", maxHealth: 1 },
    { name: "Dúvida Persistente", icon: "?", maxHealth: 1 },
    { name: "Pegadinha da Questão", icon: "◇", maxHealth: 1 },
    { name: "Mini-Boss da Revisão", icon: "👾", maxHealth: 2, isBoss: true }
  ];
  const SHOOTER_QUESTION_LIMIT = SHOOTER_ENEMIES.reduce((total, enemy) => total + enemy.maxHealth, 0)
    + STARTING_LIVES - 1;

  const elements = {
    startScreen: document.querySelector("#start-screen"),
    gameScreen: document.querySelector("#game-screen"),
    bossScreen: document.querySelector("#boss-screen"),
    resultScreen: document.querySelector("#result-screen"),
    cupScreen: document.querySelector("#cup-screen"),
    cupResultScreen: document.querySelector("#cup-result-screen"),
    shooterScreen: document.querySelector("#shooter-screen"),
    shooterResultScreen: document.querySelector("#shooter-result-screen"),
    finalResultScreen: document.querySelector("#final-result-screen"),
    progressScreen: document.querySelector("#progress-screen"),
    reviewResultScreen: document.querySelector("#review-result-screen"),
    modeButtons: [...document.querySelectorAll("[data-game-mode]")],
    modeDescription: document.querySelector("#mode-description"),
    subjectLabel: document.querySelector("#subject-label"),
    subjectSelect: document.querySelector("#subject-select"),
    progressButton: document.querySelector("#progress-button"),
    progressBackButton: document.querySelector("#progress-back-button"),
    progressMenuButton: document.querySelector("#progress-menu-button"),
    clearProgressButton: document.querySelector("#clear-progress-button"),
    progressTotalXp: document.querySelector("#progress-total-xp"),
    progressSubjectsCount: document.querySelector("#progress-subjects-count"),
    progressSubjectsList: document.querySelector("#progress-subjects-list"),
    progressOverallRate: document.querySelector("#progress-overall-rate"),
    progressAnswerCount: document.querySelector("#progress-answer-count"),
    progressWood: document.querySelector("#progress-wood"),
    progressIron: document.querySelector("#progress-iron"),
    progressDiamond: document.querySelector("#progress-diamond"),
    bestMineScore: document.querySelector("#best-mine-score"),
    bestCupScore: document.querySelector("#best-cup-score"),
    bestShooterScore: document.querySelector("#best-shooter-score"),
    bestFinalScore: document.querySelector("#best-final-score"),
    strongestSubject: document.querySelector("#strongest-subject"),
    strongestRate: document.querySelector("#strongest-rate"),
    weakestSubject: document.querySelector("#weakest-subject"),
    weakestRate: document.querySelector("#weakest-rate"),
    subjectPerformanceList: document.querySelector("#subject-performance-list"),
    errorTopicsList: document.querySelector("#error-topics-list"),
    savedMistakesList: document.querySelector("#saved-mistakes-list"),
    reviewResultMessage: document.querySelector("#review-result-message"),
    reviewCorrectedTotal: document.querySelector("#review-corrected-total"),
    reviewPendingTotal: document.querySelector("#review-pending-total"),
    reviewCorrectedList: document.querySelector("#review-corrected-list"),
    reviewProblemTopics: document.querySelector("#review-problem-topics"),
    reviewRetryButton: document.querySelector("#review-retry-button"),
    reviewMenuButton: document.querySelector("#review-menu-button"),
    startButton: document.querySelector("#start-button"),
    startButtonLabel: document.querySelector("#start-button-label"),
    startButtonIcon: document.querySelector("#start-button-icon"),
    quitButton: document.querySelector("#quit-button"),
    gameEyebrow: document.querySelector("#game-eyebrow"),
    currentSubject: document.querySelector("#current-subject"),
    livesValue: document.querySelector("#lives-value"),
    lifeBar: document.querySelector("#life-bar"),
    xpValue: document.querySelector("#xp-value"),
    xpBar: document.querySelector("#xp-bar"),
    phaseValue: document.querySelector("#phase-value"),
    phaseLabel: document.querySelector("#phase-label"),
    woodValue: document.querySelector("#wood-value"),
    ironValue: document.querySelector("#iron-value"),
    diamondValue: document.querySelector("#diamond-value"),
    progressBar: document.querySelector("#progress-bar"),
    resourcesBar: document.querySelector("#resources-bar"),
    topicBadge: document.querySelector("#topic-badge"),
    difficultyBadge: document.querySelector("#difficulty-badge"),
    blockIcon: document.querySelector("#block-icon"),
    blockLabel: document.querySelector("#block-label"),
    questionTitle: document.querySelector("#question-title"),
    optionsList: document.querySelector("#options-list"),
    feedbackPanel: document.querySelector("#feedback-panel"),
    feedbackTitle: document.querySelector("#feedback-title"),
    feedbackExplanation: document.querySelector("#feedback-explanation"),
    nextButton: document.querySelector("#next-button"),
    bossName: document.querySelector("#boss-name"),
    bossSubject: document.querySelector("#boss-subject"),
    bossQuestionCounter: document.querySelector("#boss-question-counter"),
    bossHealthValue: document.querySelector("#boss-health-value"),
    bossHealthBar: document.querySelector("#boss-health-bar"),
    bossPlayerLives: document.querySelector("#boss-player-lives"),
    bossTopicBadge: document.querySelector("#boss-topic-badge"),
    bossDifficultyBadge: document.querySelector("#boss-difficulty-badge"),
    bossAttackIcon: document.querySelector("#boss-attack-icon"),
    bossQuestionTitle: document.querySelector("#boss-question-title"),
    bossOptionsList: document.querySelector("#boss-options-list"),
    bossFeedbackPanel: document.querySelector("#boss-feedback-panel"),
    bossFeedbackTitle: document.querySelector("#boss-feedback-title"),
    bossFeedbackExplanation: document.querySelector("#boss-feedback-explanation"),
    bossNextButton: document.querySelector("#boss-next-button"),
    resultIcon: document.querySelector("#result-icon"),
    resultMessage: document.querySelector("#result-message"),
    correctTotal: document.querySelector("#correct-total"),
    wrongTotal: document.querySelector("#wrong-total"),
    xpTotal: document.querySelector("#xp-total"),
    finalWood: document.querySelector("#final-wood"),
    finalIron: document.querySelector("#final-iron"),
    finalDiamond: document.querySelector("#final-diamond"),
    mistakesList: document.querySelector("#mistakes-list"),
    playAgainButton: document.querySelector("#play-again-button"),
    reviewButton: document.querySelector("#review-button"),
    cupQuitButton: document.querySelector("#cup-quit-button"),
    cupCurrentSubject: document.querySelector("#cup-current-subject"),
    cupTeamName: document.querySelector("#cup-team-name"),
    cupPlayerScore: document.querySelector("#cup-player-score"),
    cupOpponentScore: document.querySelector("#cup-opponent-score"),
    cupRoundValue: document.querySelector("#cup-round-value"),
    cupProgressBar: document.querySelector("#cup-progress-bar"),
    cupTopicBadge: document.querySelector("#cup-topic-badge"),
    cupDifficultyBadge: document.querySelector("#cup-difficulty-badge"),
    cupBallIcon: document.querySelector("#cup-ball-icon"),
    cupQuestionTitle: document.querySelector("#cup-question-title"),
    cupOptionsList: document.querySelector("#cup-options-list"),
    cupFeedbackPanel: document.querySelector("#cup-feedback-panel"),
    cupFeedbackTitle: document.querySelector("#cup-feedback-title"),
    cupFeedbackExplanation: document.querySelector("#cup-feedback-explanation"),
    cupNextButton: document.querySelector("#cup-next-button"),
    cupFinalTeam: document.querySelector("#cup-final-team"),
    cupFinalPlayerScore: document.querySelector("#cup-final-player-score"),
    cupFinalOpponentScore: document.querySelector("#cup-final-opponent-score"),
    cupResultStatus: document.querySelector("#cup-result-status"),
    cupResultMessage: document.querySelector("#cup-result-message"),
    cupCorrectTotal: document.querySelector("#cup-correct-total"),
    cupWrongTotal: document.querySelector("#cup-wrong-total"),
    cupPercentage: document.querySelector("#cup-percentage"),
    cupMistakesList: document.querySelector("#cup-mistakes-list"),
    cupPlayAgainButton: document.querySelector("#cup-play-again-button"),
    cupMenuButton: document.querySelector("#cup-menu-button"),
    shooterQuitButton: document.querySelector("#shooter-quit-button"),
    shooterCurrentSubject: document.querySelector("#shooter-current-subject"),
    shooterPlayerLives: document.querySelector("#shooter-player-lives"),
    shooterPlayerHealthBar: document.querySelector("#shooter-player-health-bar"),
    shooterReticle: document.querySelector("#shooter-reticle"),
    shooterEnemyIcon: document.querySelector("#shooter-enemy-icon"),
    shooterEnemyName: document.querySelector("#shooter-enemy-name"),
    shooterEnemyHealthValue: document.querySelector("#shooter-enemy-health-value"),
    shooterEnemyHealthBar: document.querySelector("#shooter-enemy-health-bar"),
    shooterPhaseValue: document.querySelector("#shooter-phase-value"),
    shooterTopicBadge: document.querySelector("#shooter-topic-badge"),
    shooterDifficultyBadge: document.querySelector("#shooter-difficulty-badge"),
    shooterTargetIcon: document.querySelector("#shooter-target-icon"),
    shooterQuestionTitle: document.querySelector("#shooter-question-title"),
    shooterOptionsList: document.querySelector("#shooter-options-list"),
    shooterFeedbackPanel: document.querySelector("#shooter-feedback-panel"),
    shooterFeedbackTitle: document.querySelector("#shooter-feedback-title"),
    shooterFeedbackExplanation: document.querySelector("#shooter-feedback-explanation"),
    shooterNextButton: document.querySelector("#shooter-next-button"),
    shooterResultIcon: document.querySelector("#shooter-result-icon"),
    shooterResultStatus: document.querySelector("#shooter-result-status"),
    shooterResultMessage: document.querySelector("#shooter-result-message"),
    shooterEnemiesTotal: document.querySelector("#shooter-enemies-total"),
    shooterCorrectTotal: document.querySelector("#shooter-correct-total"),
    shooterAccuracy: document.querySelector("#shooter-accuracy"),
    shooterMistakesList: document.querySelector("#shooter-mistakes-list"),
    shooterPlayAgainButton: document.querySelector("#shooter-play-again-button"),
    shooterMenuButton: document.querySelector("#shooter-menu-button"),
    finalResultMessage: document.querySelector("#final-result-message"),
    finalExamCorrect: document.querySelector("#final-exam-correct"),
    finalExamWrong: document.querySelector("#final-exam-wrong"),
    finalExamPercentage: document.querySelector("#final-exam-percentage"),
    finalExamMistakesList: document.querySelector("#final-exam-mistakes-list"),
    finalExamPlayAgainButton: document.querySelector("#final-exam-play-again-button"),
    finalExamMenuButton: document.querySelector("#final-exam-menu-button")
  };

  let selectedMode = "mine";
  let selectedSubject = "";
  let subjectQuestions = [];
  let sessionQuestions = [];
  let bossQuestions = [];
  let currentIndex = 0;
  let bossQuestionIndex = 0;
  let lives = STARTING_LIVES;
  let bossHealth = BOSS_MAX_HEALTH;
  let xp = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let resources = createEmptyResources();
  let answered = false;
  let bossAnswered = false;
  let currentMistakes = [];
  let lastMistakes = [];
  let reviewMode = false;
  let finalMode = false;
  let reviewCorrectedQuestions = [];
  let bossOutcome = null;
  let cupQuestions = [];
  let cupCurrentIndex = 0;
  let cupCorrectCount = 0;
  let cupWrongCount = 0;
  let cupAnswered = false;
  let cupMistakes = [];
  let shooterQuestions = [];
  let shooterQuestionIndex = 0;
  let shooterEnemyIndex = 0;
  let shooterEnemyHealth = 1;
  let shooterLives = STARTING_LIVES;
  let shooterCorrectCount = 0;
  let shooterWrongCount = 0;
  let shooterAnswered = false;
  let shooterMistakes = [];
  let shooterEnemiesDefeated = 0;
  let playerProgress = loadProgress();

  function createEmptyResources() {
    return { wood: 0, iron: 0, diamond: 0 };
  }

  function createEmptyQuestionHistory() {
    return Object.fromEntries(QUESTION_HISTORY_MODES.map((mode) => [mode, {}]));
  }

  function createEmptyProgress() {
    return {
      version: 2,
      totalXp: 0,
      subjectsPlayed: [],
      resources: createEmptyResources(),
      bestScores: { mine: 0, cup: 0, shooter: 0, final: 0 },
      subjects: {},
      wrongQuestions: {},
      recentQuestions: createEmptyQuestionHistory()
    };
  }

  function toNonNegativeNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) && number >= 0 ? number : 0;
  }

  function getWrongQuestionKey(question) {
    return `${question.subject}::${question.question}`;
  }

  function normalizeSubjectStats(stats) {
    if (!stats || typeof stats !== "object") {
      return null;
    }

    const normalized = {
      correct: toNonNegativeNumber(stats.correct),
      wrong: toNonNegativeNumber(stats.wrong),
      plays: { mine: 0, cup: 0, shooter: 0, final: 0 },
      topics: {}
    };

    TRACKED_MODES.forEach((mode) => {
      normalized.plays[mode] = toNonNegativeNumber(stats.plays?.[mode]);
    });

    Object.entries(stats.topics || {}).forEach(([topic, topicStats]) => {
      normalized.topics[topic] = {
        correct: toNonNegativeNumber(topicStats?.correct),
        wrong: toNonNegativeNumber(topicStats?.wrong)
      };
    });

    return normalized;
  }

  function normalizeWrongQuestions(savedQuestions) {
    const normalized = {};

    Object.values(savedQuestions || {}).forEach((item) => {
      if (!item || typeof item !== "object" || typeof item.question !== "string") {
        return;
      }

      const question = {
        id: typeof item.id === "string" ? item.id : "",
        subject: String(item.subject || ""),
        topic: String(item.topic || ""),
        question: item.question,
        correctAnswer: String(item.correctAnswer || ""),
        explanation: String(item.explanation || ""),
        count: toNonNegativeNumber(item.count)
      };
      const key = getWrongQuestionKey(question);

      if (normalized[key]) {
        normalized[key].count += question.count;
      } else {
        normalized[key] = question;
      }
    });

    return normalized;
  }

  function normalizeQuestionHistory(savedHistory) {
    const normalized = createEmptyQuestionHistory();

    QUESTION_HISTORY_MODES.forEach((mode) => {
      Object.entries(savedHistory?.[mode] || {}).forEach(([subject, ids]) => {
        if (!Array.isArray(ids)) {
          return;
        }

        const uniqueIds = [];
        const seen = new Set();

        [...ids].reverse().forEach((id) => {
          if (typeof id === "string" && id && !seen.has(id)) {
            seen.add(id);
            uniqueIds.push(id);
          }
        });

        normalized[mode][subject] = uniqueIds
          .reverse()
          .slice(-QUESTION_HISTORY_LIMITS[mode]);
      });
    });

    return normalized;
  }

  function normalizeProgress(saved) {
    const progress = createEmptyProgress();

    if (!saved || typeof saved !== "object") {
      return progress;
    }

    progress.totalXp = toNonNegativeNumber(saved.totalXp);
    progress.subjectsPlayed = Array.isArray(saved.subjectsPlayed)
      ? [...new Set(saved.subjectsPlayed.filter((subject) => typeof subject === "string"))]
      : [];

    RESOURCE_KEYS.forEach((resource) => {
      progress.resources[resource] = toNonNegativeNumber(saved.resources?.[resource]);
    });

    TRACKED_MODES.forEach((mode) => {
      progress.bestScores[mode] = toNonNegativeNumber(saved.bestScores?.[mode]);
    });

    Object.entries(saved.subjects || {}).forEach(([subject, stats]) => {
      const normalizedStats = normalizeSubjectStats(stats);

      if (normalizedStats) {
        progress.subjects[subject] = normalizedStats;
      }
    });

    progress.wrongQuestions = normalizeWrongQuestions(saved.wrongQuestions);
    progress.recentQuestions = normalizeQuestionHistory(saved.recentQuestions);

    return progress;
  }

  function loadProgress() {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? normalizeProgress(JSON.parse(saved)) : createEmptyProgress();
    } catch (error) {
      console.warn("Não foi possível carregar o progresso local.", error);
      return createEmptyProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(playerProgress));
    } catch (error) {
      console.warn("Não foi possível salvar o progresso local.", error);
    }
  }

  function ensureSubjectProgress(subject) {
    if (!playerProgress.subjects[subject]) {
      playerProgress.subjects[subject] = {
        correct: 0,
        wrong: 0,
        plays: { mine: 0, cup: 0, shooter: 0, final: 0 },
        topics: {}
      };
    }

    return playerProgress.subjects[subject];
  }

  function markSubjectPlayed(subject, mode) {
    const stats = ensureSubjectProgress(subject);

    if (!playerProgress.subjectsPlayed.includes(subject)) {
      playerProgress.subjectsPlayed.push(subject);
    }

    stats.plays[mode] += 1;
    saveProgress();
  }

  function recordPersistentAnswer(question, isCorrect, extras = {}) {
    const stats = ensureSubjectProgress(question.subject);
    const topicStats = stats.topics[question.topic] || { correct: 0, wrong: 0 };
    const resultKey = isCorrect ? "correct" : "wrong";

    stats[resultKey] += 1;
    topicStats[resultKey] += 1;
    stats.topics[question.topic] = topicStats;

    if (extras.xp) {
      playerProgress.totalXp += extras.xp;
    }

    if (extras.resource && Object.hasOwn(playerProgress.resources, extras.resource)) {
      playerProgress.resources[extras.resource] += 1;
    }

    const key = getWrongQuestionKey(question);

    if (isCorrect && extras.mastered) {
      delete playerProgress.wrongQuestions[key];
    } else if (!isCorrect) {
      const savedQuestion = playerProgress.wrongQuestions[key] || {
        id: question.id || "",
        subject: question.subject,
        topic: question.topic,
        question: question.question,
        correctAnswer: question.options[question.answer],
        explanation: question.explanation,
        count: 0
      };
      savedQuestion.count += 1;
      playerProgress.wrongQuestions[key] = savedQuestion;
    }

    saveProgress();
  }

  function saveBestModeScore(mode, score) {
    if (score > playerProgress.bestScores[mode]) {
      playerProgress.bestScores[mode] = score;
      saveProgress();
    }
  }

  function createProgressEmptyState(message) {
    const element = document.createElement("p");
    element.className = "progress-empty-state";
    element.textContent = message;
    return element;
  }

  function showProgressScreen() {
    renderProgressScreen();
    showScreen("progress");
  }

  function renderProgressScreen() {
    const subjectEntries = Object.entries(playerProgress.subjects)
      .map(([subject, stats]) => {
        const total = stats.correct + stats.wrong;
        const rate = total > 0 ? Math.round((stats.correct / total) * 100) : 0;
        return { subject, stats, total, rate };
      })
      .filter((entry) => entry.total > 0);
    const totalCorrect = subjectEntries.reduce((sum, entry) => sum + entry.stats.correct, 0);
    const totalWrong = subjectEntries.reduce((sum, entry) => sum + entry.stats.wrong, 0);
    const totalAnswers = totalCorrect + totalWrong;
    const overallRate = totalAnswers > 0 ? Math.round((totalCorrect / totalAnswers) * 100) : 0;

    elements.progressTotalXp.textContent = String(playerProgress.totalXp);
    elements.progressSubjectsCount.textContent = String(playerProgress.subjectsPlayed.length);
    elements.progressSubjectsList.textContent = playerProgress.subjectsPlayed.length > 0
      ? playerProgress.subjectsPlayed.join(", ")
      : "Nenhuma ainda";
    elements.progressOverallRate.textContent = `${overallRate}%`;
    elements.progressAnswerCount.textContent = `${totalAnswers} ${totalAnswers === 1 ? "resposta" : "respostas"}`;
    elements.progressWood.textContent = String(playerProgress.resources.wood);
    elements.progressIron.textContent = String(playerProgress.resources.iron);
    elements.progressDiamond.textContent = String(playerProgress.resources.diamond);
    elements.bestMineScore.textContent = playerProgress.bestScores.mine > 0 ? `${playerProgress.bestScores.mine} XP` : "—";
    elements.bestCupScore.textContent = playerProgress.bestScores.cup > 0 ? `${playerProgress.bestScores.cup}/10` : "—";
    elements.bestShooterScore.textContent = playerProgress.bestScores.shooter > 0 ? `${playerProgress.bestScores.shooter}/6` : "—";
    elements.bestFinalScore.textContent = playerProgress.bestScores.final > 0 ? `${playerProgress.bestScores.final}/${FINAL_EXAM_LENGTH}` : "—";

    const rankedSubjects = [...subjectEntries].sort((a, b) => b.rate - a.rate || b.total - a.total);
    const strongest = rankedSubjects[0];
    const weakest = rankedSubjects.length > 0 ? rankedSubjects[rankedSubjects.length - 1] : null;

    elements.strongestSubject.textContent = strongest?.subject || "Aguardando partidas";
    elements.strongestRate.textContent = strongest
      ? `${strongest.rate}% de acertos · ${strongest.stats.correct} certas`
      : "Responda algumas questões";
    elements.weakestSubject.textContent = weakest?.subject || "Aguardando partidas";
    elements.weakestRate.textContent = weakest
      ? `${weakest.rate}% de acertos · ${weakest.stats.wrong} erros`
      : "Seus erros aparecerão aqui";

    renderSubjectPerformance(subjectEntries);
    renderErrorTopics(subjectEntries);
    renderSavedMistakes();
  }

  function renderSubjectPerformance(subjectEntries) {
    elements.subjectPerformanceList.replaceChildren();

    if (subjectEntries.length === 0) {
      elements.subjectPerformanceList.append(createProgressEmptyState("Jogue qualquer modo para começar seu histórico por matéria."));
      return;
    }

    [...subjectEntries]
      .sort((a, b) => b.rate - a.rate || a.subject.localeCompare(b.subject, "pt-BR"))
      .forEach(({ subject, stats, total, rate }) => {
        const card = document.createElement("article");
        const heading = document.createElement("div");
        const title = document.createElement("strong");
        const percentage = document.createElement("span");
        const details = document.createElement("p");
        const meter = document.createElement("div");
        const fill = document.createElement("div");

        card.className = "subject-performance-card";
        heading.className = "subject-performance-heading";
        title.textContent = subject;
        percentage.textContent = `${rate}%`;
        details.textContent = `${stats.correct} acertos · ${stats.wrong} erros · ${total} respostas`;
        meter.className = "subject-rate-meter";
        fill.style.width = `${rate}%`;
        meter.append(fill);
        heading.append(title, percentage);
        card.append(heading, details, meter);
        elements.subjectPerformanceList.append(card);
      });
  }

  function renderErrorTopics(subjectEntries) {
    elements.errorTopicsList.replaceChildren();
    const topics = subjectEntries.flatMap(({ subject, stats }) => (
      Object.entries(stats.topics).map(([topic, values]) => ({ subject, topic, wrong: values.wrong }))
    )).filter((item) => item.wrong > 0)
      .sort((a, b) => b.wrong - a.wrong || a.topic.localeCompare(b.topic, "pt-BR"));

    if (topics.length === 0) {
      elements.errorTopicsList.append(createProgressEmptyState("Nenhum tema com erro registrado. Continue assim!"));
      return;
    }

    topics.slice(0, 8).forEach((item, index) => {
      const row = document.createElement("article");
      const rank = document.createElement("span");
      const copy = document.createElement("div");
      const topic = document.createElement("strong");
      const subject = document.createElement("small");
      const count = document.createElement("b");

      row.className = "error-ranking-row";
      rank.textContent = String(index + 1).padStart(2, "0");
      topic.textContent = item.topic;
      subject.textContent = item.subject;
      count.textContent = `${item.wrong} ${item.wrong === 1 ? "erro" : "erros"}`;
      copy.append(topic, subject);
      row.append(rank, copy, count);
      elements.errorTopicsList.append(row);
    });
  }

  function renderSavedMistakes() {
    elements.savedMistakesList.replaceChildren();
    const mistakes = Object.values(playerProgress.wrongQuestions)
      .sort((a, b) => b.count - a.count || a.question.localeCompare(b.question, "pt-BR"));

    if (mistakes.length === 0) {
      elements.savedMistakesList.append(createProgressEmptyState("As questões erradas ficarão salvas aqui para orientar sua revisão."));
      return;
    }

    mistakes.slice(0, 6).forEach((item) => {
      const card = document.createElement("article");
      const meta = document.createElement("span");
      const title = document.createElement("strong");
      const answer = document.createElement("p");
      const explanation = document.createElement("p");

      card.className = "saved-mistake-card";
      meta.textContent = `${item.subject} · ${item.topic} · ${item.count}x`;
      title.textContent = item.question;
      answer.className = "correct-answer";
      answer.textContent = `Resposta correta: ${item.correctAnswer}`;
      explanation.textContent = item.explanation;
      card.append(meta, title, answer, explanation);
      elements.savedMistakesList.append(card);
    });
  }

  function clearSavedProgress() {
    const confirmed = window.confirm("Limpar todo o progresso salvo neste navegador? Esta ação não pode ser desfeita.");

    if (!confirmed) {
      return;
    }

    try {
      localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch (error) {
      console.warn("Não foi possível remover o progresso local.", error);
    }

    playerProgress = createEmptyProgress();
    renderProgressScreen();
  }

  function shuffle(items) {
    const copy = [...items];

    for (let index = copy.length - 1; index > 0; index -= 1) {
      const randomIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
    }

    return copy;
  }

  function getRecentQuestionIds(mode, subject) {
    return playerProgress.recentQuestions?.[mode]?.[subject] || [];
  }

  function createQuestionBag(pool, { mode, subject, count, excludeIds = [] }) {
    const questionsById = new Map(
      pool
        .filter((question) => typeof question.id === "string" && question.id)
        .map((question) => [question.id, question])
    );
    const excluded = new Set(excludeIds);
    const recentIds = getRecentQuestionIds(mode, subject);
    const recentSet = new Set(recentIds);
    const available = shuffle(
      [...questionsById.values()].filter((question) => !excluded.has(question.id) && !recentSet.has(question.id))
    );
    const selected = available.slice(0, count);
    const selectedIds = new Set(selected.map((question) => question.id));

    if (selected.length < count) {
      const missing = count - selected.length;
      const oldestRecent = recentIds
        .map((id) => questionsById.get(id))
        .filter((question) => question && !excluded.has(question.id) && !selectedIds.has(question.id));
      const releaseWindow = oldestRecent.slice(0, Math.max(missing * 2, missing));

      shuffle(releaseWindow).slice(0, missing).forEach((question) => {
        selected.push(question);
        selectedIds.add(question.id);
      });
    }

    if (selected.length < count) {
      const fallback = shuffle(
        [...questionsById.values()].filter((question) => !excluded.has(question.id) && !selectedIds.has(question.id))
      );
      selected.push(...fallback.slice(0, count - selected.length));
    }

    return selected;
  }

  function recordQuestionUse(mode, question) {
    if (!QUESTION_HISTORY_MODES.includes(mode) || !question?.id || !question.subject) {
      return;
    }

    const modeHistory = playerProgress.recentQuestions[mode];
    const current = modeHistory[question.subject] || [];
    modeHistory[question.subject] = [
      ...current.filter((id) => id !== question.id),
      question.id
    ].slice(-QUESTION_HISTORY_LIMITS[mode]);
    saveProgress();
  }

  function getSavedReviewQuestions(subject) {
    const bank = Array.isArray(window.questions) ? window.questions : [];
    const byId = new Map(bank.filter((question) => question.id).map((question) => [question.id, question]));
    const byText = new Map(bank.map((question) => [getWrongQuestionKey(question), question]));
    const unique = new Map();

    Object.values(playerProgress.wrongQuestions)
      .filter((item) => item.subject === subject)
      .forEach((item) => {
        const question = (item.id && byId.get(item.id)) || byText.get(getWrongQuestionKey(item));

        if (question && question.subject === subject) {
          unique.set(question.id || getWrongQuestionKey(question), question);
        }
      });

    return [...unique.values()];
  }

  function populateReviewSubjects() {
    const subjects = [...new Set(
      Object.values(playerProgress.wrongQuestions).map((item) => item.subject).filter(Boolean)
    )]
      .filter((subject) => getSavedReviewQuestions(subject).length > 0)
      .sort((a, b) => a.localeCompare(b, "pt-BR"));

    elements.subjectSelect.replaceChildren();

    if (subjects.length === 0) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = "Nenhuma questão pendente";
      elements.subjectSelect.append(option);
      elements.subjectSelect.disabled = true;
      elements.startButton.disabled = true;
      return;
    }

    subjects.forEach((subject) => {
      const option = document.createElement("option");
      const pendingCount = getSavedReviewQuestions(subject).length;
      option.value = subject;
      option.textContent = `${subject} · ${pendingCount} ${pendingCount === 1 ? "pendência" : "pendências"}`;
      elements.subjectSelect.append(option);
    });

    elements.subjectSelect.disabled = false;
    elements.startButton.disabled = false;
  }

  function showScreen(screen) {
    elements.startScreen.hidden = screen !== "start";
    elements.gameScreen.hidden = screen !== "game";
    elements.bossScreen.hidden = screen !== "boss";
    elements.resultScreen.hidden = screen !== "result";
    elements.cupScreen.hidden = screen !== "cup";
    elements.cupResultScreen.hidden = screen !== "cup-result";
    elements.shooterScreen.hidden = screen !== "shooter";
    elements.shooterResultScreen.hidden = screen !== "shooter-result";
    elements.finalResultScreen.hidden = screen !== "final-result";
    elements.progressScreen.hidden = screen !== "progress";
    elements.reviewResultScreen.hidden = screen !== "review-result";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectGameMode(mode) {
    selectedMode = mode;

    elements.modeButtons.forEach((button) => {
      const isSelected = button.dataset.gameMode === mode;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    const modeCopy = {
      mine: {
        label: "Escolha a mina que deseja explorar",
        description: "Quebre 10 blocos e encare o Boss da matéria.",
        button: "Iniciar mineração",
        icon: "⛏️"
      },
      cup: {
        label: "Escolha a matéria que representará seu time",
        description: "Jogue 10 questões: 7 acertos vencem, 5 ou 6 garantem o empate.",
        button: "Entrar em campo",
        icon: "⚽"
      },
      shooter: {
        label: "Escolha a matéria da missão",
        description: "Supere 5 inimigos abstratos e proteja suas 3 vidas.",
        button: "Iniciar missão",
        icon: "🎯"
      },
      final: {
        label: "Escolha a matéria do simulado",
        description: `Responda ${FINAL_EXAM_LENGTH} questões com histórico separado das últimas 100 utilizadas.`,
        button: "Iniciar simulado",
        icon: "📝"
      },
      review: {
        label: "Escolha uma matéria com erros salvos",
        description: "Responda somente às questões pendentes e retire da lista aquelas que dominar.",
        button: "Revisar meus erros",
        icon: "🧠"
      }
    }[mode];

    elements.subjectLabel.textContent = modeCopy.label;
    elements.modeDescription.textContent = modeCopy.description;
    elements.startButtonLabel.textContent = modeCopy.button;
    elements.startButtonIcon.textContent = modeCopy.icon;
    elements.startButton.classList.toggle("button-primary", mode === "mine");
    elements.startButton.classList.toggle("button-cup", mode === "cup");
    elements.startButton.classList.toggle("button-shooter", mode === "shooter");
    elements.startButton.classList.toggle("button-final", mode === "final");
    elements.startButton.classList.toggle("button-review", mode === "review");

    if (mode === "review") {
      populateReviewSubjects();
    } else {
      populateSubjects();
    }
  }

  function startSelectedGame() {
    if (selectedMode === "cup") {
      startCupGame();
      return;
    }

    if (selectedMode === "shooter") {
      startShooterGame();
      return;
    }

    if (selectedMode === "review") {
      startSavedMistakeReview();
      return;
    }

    if (selectedMode === "final") {
      startFinalExam();
      return;
    }

    startSubjectGame();
  }

  function populateSubjects() {
    const bank = Array.isArray(window.questions) ? window.questions : [];
    const subjects = [...new Set(bank.map((item) => item.subject))].sort((a, b) => a.localeCompare(b, "pt-BR"));

    elements.subjectSelect.replaceChildren();

    if (subjects.length === 0) {
      const option = document.createElement("option");
      option.textContent = "Banco de perguntas indisponível";
      option.value = "";
      elements.subjectSelect.append(option);
      elements.subjectSelect.disabled = true;
      elements.startButton.disabled = true;
      return;
    }

    subjects.forEach((subject) => {
      const option = document.createElement("option");
      option.value = subject;
      option.textContent = subject;
      elements.subjectSelect.append(option);
    });

    elements.subjectSelect.disabled = false;
    elements.startButton.disabled = false;
  }

  function resetSession() {
    currentIndex = 0;
    bossQuestionIndex = 0;
    lives = STARTING_LIVES;
    bossHealth = BOSS_MAX_HEALTH;
    xp = 0;
    correctCount = 0;
    wrongCount = 0;
    resources = createEmptyResources();
    answered = false;
    bossAnswered = false;
    currentMistakes = [];
    reviewCorrectedQuestions = [];
    bossOutcome = null;
  }

  function startSubjectGame() {
    selectedSubject = elements.subjectSelect.value;
    subjectQuestions = window.questions.filter((item) => item.subject === selectedSubject);

    if (subjectQuestions.length < GAME_LENGTH) {
      return;
    }

    markSubjectPlayed(selectedSubject, "mine");
    reviewMode = false;
    finalMode = false;
    sessionQuestions = createQuestionBag(subjectQuestions, {
      mode: "mine",
      subject: selectedSubject,
      count: GAME_LENGTH
    });
    prepareBossQuestions();
    startSession();
  }

  function prepareBossQuestions() {
    const eligible = subjectQuestions.filter((question) => question.difficulty !== "fácil");
    bossQuestions = createQuestionBag(eligible, {
      mode: "boss",
      subject: selectedSubject,
      count: BOSS_QUESTION_LIMIT,
      excludeIds: sessionQuestions.map((question) => question.id)
    });
  }

  function startMistakeReview() {
    if (lastMistakes.length === 0) {
      return;
    }

    reviewMode = true;
    finalMode = false;
    selectedSubject = lastMistakes[0].question.subject;
    const reviewQuestions = [...new Map(
      lastMistakes.map((mistake) => [mistake.question.id || getWrongQuestionKey(mistake.question), mistake.question])
    ).values()];
    sessionQuestions = createQuestionBag(reviewQuestions, {
      mode: "review",
      subject: selectedSubject,
      count: reviewQuestions.length
    });
    bossQuestions = [];
    startSession();
  }

  function startSavedMistakeReview(subject = elements.subjectSelect.value) {
    const savedQuestions = getSavedReviewQuestions(subject);

    if (!subject || savedQuestions.length === 0) {
      populateReviewSubjects();
      return;
    }

    reviewMode = true;
    finalMode = false;
    selectedSubject = subject;
    sessionQuestions = createQuestionBag(savedQuestions, {
      mode: "review",
      subject: selectedSubject,
      count: savedQuestions.length
    });
    bossQuestions = [];
    startSession();
  }

  function startFinalExam() {
    selectedSubject = elements.subjectSelect.value;
    subjectQuestions = window.questions.filter((item) => item.subject === selectedSubject);

    if (subjectQuestions.length < FINAL_EXAM_LENGTH) {
      return;
    }

    markSubjectPlayed(selectedSubject, "final");
    reviewMode = false;
    finalMode = true;
    sessionQuestions = createQuestionBag(subjectQuestions, {
      mode: "final",
      subject: selectedSubject,
      count: FINAL_EXAM_LENGTH
    });
    bossQuestions = [];
    startSession();
  }

  function startSession() {
    resetSession();
    showScreen("game");
    renderQuestion();
  }

  function createOptionButtons(container, question, onSelect) {
    container.replaceChildren();

    question.options.forEach((option, optionIndex) => {
      const button = document.createElement("button");
      const letter = document.createElement("span");
      const text = document.createElement("span");

      button.type = "button";
      button.className = "option-button";
      button.dataset.optionIndex = String(optionIndex);
      letter.className = "option-letter";
      letter.textContent = String.fromCharCode(65 + optionIndex);
      text.textContent = option;
      button.append(letter, text);
      button.addEventListener("click", () => onSelect(optionIndex));
      container.append(button);
    });
  }

  function markAnswer(container, question, selectedIndex) {
    const isCorrect = selectedIndex === question.answer;
    const buttons = [...container.querySelectorAll(".option-button")];

    buttons.forEach((button, optionIndex) => {
      button.disabled = true;

      if (optionIndex === question.answer) {
        button.classList.add("correct");
      }

      if (!isCorrect && optionIndex === selectedIndex) {
        button.classList.add("wrong");
      }
    });

    return isCorrect;
  }

  function renderMistakeCards(container, mistakes, emptyMessage, variantClass = "") {
    container.replaceChildren();

    if (mistakes.length === 0) {
      const message = document.createElement("p");
      message.className = "empty-mistakes";
      message.textContent = emptyMessage;
      container.append(message);
      return;
    }

    mistakes.forEach(({ question, selectedIndex }, index) => {
      const card = document.createElement("article");
      const title = document.createElement("h4");
      const selected = document.createElement("p");
      const correct = document.createElement("p");
      const explanation = document.createElement("p");

      card.className = `mistake-card${variantClass ? ` ${variantClass}` : ""}`;
      title.textContent = `${index + 1}. ${question.question}`;
      selected.textContent = `Sua resposta: ${question.options[selectedIndex]}`;
      correct.className = "correct-answer";
      correct.textContent = `Resposta correta: ${question.options[question.answer]}`;
      explanation.textContent = `Explicação: ${question.explanation}`;
      card.append(title, selected, correct, explanation);
      container.append(card);
    });
  }

  function getCupTeamName(subject) {
    return `${subject} FC`;
  }

  function resetCupMatch() {
    cupCurrentIndex = 0;
    cupCorrectCount = 0;
    cupWrongCount = 0;
    cupAnswered = false;
    cupMistakes = [];
  }

  function startCupGame() {
    selectedSubject = elements.subjectSelect.value;
    subjectQuestions = window.questions.filter((item) => item.subject === selectedSubject);

    if (subjectQuestions.length < GAME_LENGTH) {
      return;
    }

    reviewMode = false;
    finalMode = false;
    markSubjectPlayed(selectedSubject, "cup");
    cupQuestions = createQuestionBag(subjectQuestions, {
      mode: "cup",
      subject: selectedSubject,
      count: GAME_LENGTH
    });
    resetCupMatch();
    showScreen("cup");
    renderCupQuestion();
  }

  function renderCupQuestion() {
    const question = cupQuestions[cupCurrentIndex];
    const reward = REWARDS[question.difficulty];

    cupAnswered = false;
    elements.cupCurrentSubject.textContent = selectedSubject;
    elements.cupTeamName.textContent = getCupTeamName(selectedSubject);
    elements.cupTopicBadge.textContent = question.topic;
    elements.cupDifficultyBadge.textContent = question.difficulty;
    elements.cupDifficultyBadge.className = `badge ${reward.className}`;
    elements.cupQuestionTitle.textContent = question.question;
    elements.cupBallIcon.textContent = "⚽";
    elements.cupBallIcon.className = "cup-ball";
    elements.cupFeedbackPanel.hidden = true;
    elements.cupFeedbackPanel.className = "feedback-panel";
    elements.cupNextButton.hidden = true;
    createOptionButtons(elements.cupOptionsList, question, answerCupQuestion);
    recordQuestionUse("cup", question);
    updateCupScoreboard();
  }

  function answerCupQuestion(selectedIndex) {
    if (cupAnswered) {
      return;
    }

    cupAnswered = true;
    const question = cupQuestions[cupCurrentIndex];
    const isCorrect = markAnswer(elements.cupOptionsList, question, selectedIndex);

    if (isCorrect) {
      cupCorrectCount += 1;
      recordPersistentAnswer(question, true);
      elements.cupFeedbackTitle.textContent = "GOL! Resposta certa para o seu time.";
      elements.cupBallIcon.textContent = "🥅";
      elements.cupBallIcon.classList.add("is-goal");
    } else {
      cupWrongCount += 1;
      cupMistakes.push({ question, selectedIndex });
      recordPersistentAnswer(question, false);
      elements.cupFeedbackTitle.textContent = `Chance perdida. Resposta correta: ${question.options[question.answer]}`;
      elements.cupFeedbackPanel.classList.add("is-wrong");
      elements.cupBallIcon.textContent = "💨";
      elements.cupBallIcon.classList.add("is-miss");
    }

    elements.cupFeedbackExplanation.textContent = question.explanation;
    elements.cupFeedbackPanel.hidden = false;
    elements.cupNextButton.textContent = cupCurrentIndex === GAME_LENGTH - 1
      ? "Ver placar final"
      : "Próxima jogada →";
    elements.cupNextButton.hidden = false;
    updateCupScoreboard();
    elements.cupNextButton.focus();
  }

  function updateCupScoreboard() {
    elements.cupPlayerScore.textContent = String(cupCorrectCount);
    elements.cupOpponentScore.textContent = String(cupWrongCount);
    elements.cupRoundValue.textContent = `Questão ${cupCurrentIndex + 1}/${GAME_LENGTH}`;
    const progress = cupCurrentIndex === 0 ? 0 : (cupCurrentIndex / (GAME_LENGTH - 1)) * 100;
    elements.cupProgressBar.style.width = `${progress}%`;
  }

  function goToNextCupQuestion() {
    if (!cupAnswered) {
      return;
    }

    if (cupCurrentIndex >= GAME_LENGTH - 1) {
      showCupResults();
      return;
    }

    cupCurrentIndex += 1;
    renderCupQuestion();
  }

  function getCupOutcome() {
    if (cupCorrectCount >= 7) {
      return { key: "win", label: "VITÓRIA", opponentScore: cupWrongCount };
    }

    if (cupCorrectCount >= 5) {
      return { key: "draw", label: "EMPATE", opponentScore: cupCorrectCount };
    }

    return { key: "loss", label: "DERROTA", opponentScore: cupWrongCount };
  }

  function showCupResults() {
    const outcome = getCupOutcome();
    const percentage = Math.round((cupCorrectCount / GAME_LENGTH) * 100);
    const teamName = getCupTeamName(selectedSubject);
    const messages = {
      win: "Grande atuação! Você dominou o conteúdo e venceu a Prova United.",
      draw: "Partida equilibrada. Mais uma revisão pode transformar o empate em vitória.",
      loss: "A Prova United levou esta, mas as jogadas abaixo mostram exatamente o que revisar."
    };

    saveBestModeScore("cup", cupCorrectCount);

    elements.cupFinalTeam.textContent = teamName;
    elements.cupFinalPlayerScore.textContent = String(cupCorrectCount);
    elements.cupFinalOpponentScore.textContent = String(outcome.opponentScore);
    elements.cupResultStatus.textContent = outcome.label;
    elements.cupResultStatus.className = `cup-result-status is-${outcome.key}`;
    elements.cupResultMessage.textContent = messages[outcome.key];
    elements.cupCorrectTotal.textContent = String(cupCorrectCount);
    elements.cupWrongTotal.textContent = String(cupWrongCount);
    elements.cupPercentage.textContent = `${percentage}%`;
    renderMistakeCards(
      elements.cupMistakesList,
      cupMistakes,
      "Partida perfeita! Você não deixou nenhuma jogada para revisão.",
      "cup-mistake-card"
    );
    showScreen("cup-result");
  }

  function resetShooterMission() {
    shooterQuestionIndex = 0;
    shooterEnemyIndex = 0;
    shooterEnemyHealth = SHOOTER_ENEMIES[0].maxHealth;
    shooterLives = STARTING_LIVES;
    shooterCorrectCount = 0;
    shooterWrongCount = 0;
    shooterAnswered = false;
    shooterMistakes = [];
    shooterEnemiesDefeated = 0;
  }

  function startShooterGame() {
    selectedSubject = elements.subjectSelect.value;
    subjectQuestions = window.questions.filter((item) => item.subject === selectedSubject);

    if (subjectQuestions.length < GAME_LENGTH) {
      return;
    }

    reviewMode = false;
    finalMode = false;
    markSubjectPlayed(selectedSubject, "shooter");
    shooterQuestions = createQuestionBag(subjectQuestions, {
      mode: "shooter",
      subject: selectedSubject,
      count: SHOOTER_QUESTION_LIMIT
    });
    resetShooterMission();
    showScreen("shooter");
    renderShooterQuestion();
  }

  function getShooterQuestion() {
    if (shooterQuestionIndex >= shooterQuestions.length) {
      shooterQuestions.push(...createQuestionBag(subjectQuestions, {
        mode: "shooter",
        subject: selectedSubject,
        count: SHOOTER_QUESTION_LIMIT,
        excludeIds: shooterQuestions.map((question) => question.id)
      }));
    }

    return shooterQuestions[shooterQuestionIndex];
  }

  function renderShooterQuestion() {
    const question = getShooterQuestion();
    const reward = REWARDS[question.difficulty];
    const enemy = SHOOTER_ENEMIES[shooterEnemyIndex];

    shooterAnswered = false;
    elements.shooterCurrentSubject.textContent = selectedSubject;
    elements.shooterTopicBadge.textContent = question.topic;
    elements.shooterDifficultyBadge.textContent = question.difficulty;
    elements.shooterDifficultyBadge.className = `badge ${reward.className}`;
    elements.shooterQuestionTitle.textContent = question.question;
    elements.shooterEnemyName.textContent = enemy.name;
    elements.shooterEnemyIcon.textContent = enemy.icon;
    elements.shooterEnemyIcon.className = `enemy-avatar${enemy.isBoss ? " is-mini-boss" : ""}`;
    elements.shooterTargetIcon.textContent = "⌖";
    elements.shooterTargetIcon.className = "target-module";
    elements.shooterReticle.className = "";
    elements.shooterFeedbackPanel.hidden = true;
    elements.shooterFeedbackPanel.className = "feedback-panel";
    elements.shooterNextButton.hidden = true;
    createOptionButtons(elements.shooterOptionsList, question, answerShooterQuestion);
    recordQuestionUse("shooter", question);
    updateShooterHud();
  }

  function answerShooterQuestion(selectedIndex) {
    if (shooterAnswered) {
      return;
    }

    shooterAnswered = true;
    const question = getShooterQuestion();
    const enemy = SHOOTER_ENEMIES[shooterEnemyIndex];
    const isCorrect = markAnswer(elements.shooterOptionsList, question, selectedIndex);

    if (isCorrect) {
      shooterCorrectCount += 1;
      recordPersistentAnswer(question, true);
      shooterEnemyHealth = Math.max(0, shooterEnemyHealth - 1);
      elements.shooterFeedbackTitle.textContent = shooterEnemyHealth === 0
        ? `${enemy.name} neutralizado!`
        : `Ataque certeiro! -1 de vida de ${enemy.name}.`;
      elements.shooterTargetIcon.textContent = "✓";
      elements.shooterTargetIcon.classList.add("is-hit");
      elements.shooterEnemyIcon.classList.add("is-hit");

      if (shooterEnemyHealth === 0) {
        shooterEnemiesDefeated += 1;
      }
    } else {
      shooterWrongCount += 1;
      shooterLives = Math.max(0, shooterLives - 1);
      shooterMistakes.push({ question, selectedIndex });
      recordPersistentAnswer(question, false);
      elements.shooterFeedbackTitle.textContent = `Contra-ataque recebido. Resposta correta: ${question.options[question.answer]}`;
      elements.shooterFeedbackPanel.classList.add("is-wrong");
      elements.shooterTargetIcon.textContent = "×";
      elements.shooterTargetIcon.classList.add("is-miss");
      elements.shooterReticle.className = "player-hit";
    }

    elements.shooterFeedbackExplanation.textContent = question.explanation;
    elements.shooterFeedbackPanel.hidden = false;

    if (shooterLives === 0 || (shooterEnemyIndex === SHOOTER_ENEMIES.length - 1 && shooterEnemyHealth === 0)) {
      elements.shooterNextButton.textContent = "Ver relatório";
    } else if (shooterEnemyHealth === 0) {
      elements.shooterNextButton.textContent = "Próximo inimigo →";
    } else {
      elements.shooterNextButton.textContent = "Novo ataque →";
    }

    elements.shooterNextButton.hidden = false;
    updateShooterHud();
    elements.shooterNextButton.focus();
  }

  function updateShooterHud() {
    const enemy = SHOOTER_ENEMIES[shooterEnemyIndex];
    const hearts = "❤️ ".repeat(shooterLives).trim();
    const playerPercentage = (shooterLives / STARTING_LIVES) * 100;
    const enemyPercentage = (shooterEnemyHealth / enemy.maxHealth) * 100;

    elements.shooterPlayerLives.textContent = shooterLives > 0 ? hearts : "💔 0";
    elements.shooterPlayerLives.setAttribute("aria-label", `${shooterLives} ${shooterLives === 1 ? "vida" : "vidas"}`);
    elements.shooterPlayerHealthBar.style.width = `${playerPercentage}%`;
    elements.shooterEnemyHealthValue.textContent = `${shooterEnemyHealth}/${enemy.maxHealth}`;
    elements.shooterEnemyHealthBar.style.width = `${enemyPercentage}%`;
    elements.shooterPhaseValue.textContent = `Inimigo ${shooterEnemyIndex + 1}/${SHOOTER_ENEMIES.length}`;
  }

  function goToNextShooterQuestion() {
    if (!shooterAnswered) {
      return;
    }

    if (shooterLives === 0 || (shooterEnemyIndex === SHOOTER_ENEMIES.length - 1 && shooterEnemyHealth === 0)) {
      showShooterResults();
      return;
    }

    if (shooterEnemyHealth === 0) {
      shooterEnemyIndex += 1;
      shooterEnemyHealth = SHOOTER_ENEMIES[shooterEnemyIndex].maxHealth;
    }

    shooterQuestionIndex += 1;
    renderShooterQuestion();
  }

  function showShooterResults() {
    const missionComplete = shooterEnemiesDefeated === SHOOTER_ENEMIES.length;
    const totalAnswers = shooterCorrectCount + shooterWrongCount;
    const accuracy = totalAnswers > 0 ? Math.round((shooterCorrectCount / totalAnswers) * 100) : 0;

    saveBestModeScore("shooter", shooterCorrectCount);

    elements.shooterResultIcon.textContent = missionComplete ? "🛡️" : "🔧";
    elements.shooterResultStatus.textContent = missionComplete ? "SISTEMA PROTEGIDO" : "MISSÃO INTERROMPIDA";
    elements.shooterResultStatus.className = `shooter-result-status ${missionComplete ? "is-complete" : "is-failed"}`;
    elements.shooterResultMessage.textContent = missionComplete
      ? "Todos os bugs foram neutralizados, incluindo o Mini-Boss da Revisão."
      : "Suas vidas acabaram. Analise as falhas abaixo e reinicie a missão quando estiver pronto.";
    elements.shooterEnemiesTotal.textContent = `${shooterEnemiesDefeated}/${SHOOTER_ENEMIES.length}`;
    elements.shooterCorrectTotal.textContent = String(shooterCorrectCount);
    elements.shooterAccuracy.textContent = `${accuracy}%`;
    renderMistakeCards(
      elements.shooterMistakesList,
      shooterMistakes,
      "Precisão perfeita! Nenhuma falha registrada nesta missão.",
      "shooter-mistake-card"
    );
    showScreen("shooter-result");
  }

  function awardQuestion(question) {
    const reward = REWARDS[question.difficulty];
    correctCount += 1;
    xp += reward.xp;
    resources[reward.resource] += 1;
    recordPersistentAnswer(question, true, { xp: reward.xp, resource: reward.resource });
    return reward;
  }

  function recordMistake(question, selectedIndex) {
    wrongCount += 1;
    lives = Math.max(0, lives - 1);
    currentMistakes.push({ question, selectedIndex });
    recordPersistentAnswer(question, false);
  }

  function renderQuestion() {
    const question = sessionQuestions[currentIndex];
    const reward = REWARDS[question.difficulty];

    answered = false;
    elements.gameScreen.classList.toggle("is-error-review", reviewMode);
    elements.gameScreen.classList.toggle("is-final-exam", finalMode);
    elements.gameEyebrow.textContent = reviewMode ? "Revisão dos erros" : finalMode ? "Simulado Final" : "Explorando";
    elements.currentSubject.textContent = reviewMode
      ? `${question.subject} · revisão`
      : finalMode ? `${question.subject} · simulado` : question.subject;
    elements.phaseLabel.textContent = reviewMode || finalMode ? "Questão" : "Fase";
    elements.blockLabel.textContent = reviewMode ? "Pendência atual" : finalMode ? "Questão do simulado" : "Bloco atual";
    elements.topicBadge.textContent = question.topic;
    elements.difficultyBadge.textContent = question.difficulty;
    elements.difficultyBadge.className = `badge ${reward.className}`;
    elements.questionTitle.textContent = question.question;
    elements.blockIcon.textContent = reviewMode ? "🧠" : finalMode ? "📝" : "⛏️";
    elements.blockIcon.className = reviewMode
      ? "mine-block block-review"
      : finalMode ? "mine-block block-final" : `mine-block block-${reward.resource}`;
    elements.feedbackPanel.hidden = true;
    elements.feedbackPanel.className = "feedback-panel";
    elements.nextButton.hidden = true;
    createOptionButtons(elements.optionsList, question, answerQuestion);
    recordQuestionUse(reviewMode ? "review" : finalMode ? "final" : "mine", question);
    updateHud();
  }

  function answerQuestion(selectedIndex) {
    if (answered) {
      return;
    }

    answered = true;
    const question = sessionQuestions[currentIndex];
    const isCorrect = markAnswer(elements.optionsList, question, selectedIndex);

    if (isCorrect) {
      if (reviewMode) {
        correctCount += 1;
        reviewCorrectedQuestions.push(question);
        recordPersistentAnswer(question, true, { mastered: true });
        elements.feedbackTitle.textContent = "Questão dominada! Ela saiu da sua lista de revisão.";
        elements.blockIcon.textContent = "✅";
      } else if (finalMode) {
        correctCount += 1;
        recordPersistentAnswer(question, true);
        elements.feedbackTitle.textContent = "Resposta correta! Ponto confirmado no simulado.";
        elements.blockIcon.textContent = "✅";
      } else {
        const reward = awardQuestion(question);
        elements.feedbackTitle.textContent = `Bloco minerado! +${reward.xp} XP e 1 ${reward.label}.`;
        elements.blockIcon.textContent = reward.icon;
      }
      elements.blockIcon.classList.add("mined");
    } else {
      if (reviewMode || finalMode) {
        wrongCount += 1;
        currentMistakes.push({ question, selectedIndex });
        recordPersistentAnswer(question, false);
        elements.feedbackTitle.textContent = finalMode
          ? `Resposta incorreta. A correta é: ${question.options[question.answer]}`
          : `Ainda precisa revisar. Resposta correta: ${question.options[question.answer]}`;
      } else {
        recordMistake(question, selectedIndex);
        elements.feedbackTitle.textContent = `O bloco resistiu. Resposta correta: ${question.options[question.answer]}`;
      }
      elements.feedbackPanel.classList.add("is-wrong");
      elements.blockIcon.textContent = "💥";
      elements.blockIcon.classList.add("broken");
    }

    elements.feedbackExplanation.textContent = question.explanation;
    elements.feedbackPanel.hidden = false;
    elements.nextButton.textContent = currentIndex === sessionQuestions.length - 1
      ? reviewMode ? "Concluir revisão" : finalMode ? "Ver resultado" : "Enfrentar o Boss"
      : reviewMode ? "Próxima pendência →" : finalMode ? "Próxima questão →" : "Próximo bloco →";
    elements.nextButton.hidden = false;
    updateHud();
    elements.nextButton.focus();
  }

  function updateHud() {
    const total = sessionQuestions.length;
    const hearts = "❤️ ".repeat(lives).trim();

    elements.livesValue.textContent = lives > 0 ? hearts : "💔 0";
    elements.livesValue.setAttribute("aria-label", `${lives} ${lives === 1 ? "vida" : "vidas"}`);
    elements.xpValue.textContent = String(xp);
    elements.lifeBar.style.width = `${(lives / STARTING_LIVES) * 100}%`;
    elements.xpBar.style.width = `${Math.min((xp / 300) * 100, 100)}%`;
    elements.phaseValue.textContent = `${currentIndex + 1}/${total}`;
    elements.woodValue.textContent = String(resources.wood);
    elements.ironValue.textContent = String(resources.iron);
    elements.diamondValue.textContent = String(resources.diamond);
    elements.progressBar.style.width = `${((currentIndex + 1) / total) * 100}%`;
  }

  function goToNextQuestion() {
    if (!answered) {
      return;
    }

    if (currentIndex >= sessionQuestions.length - 1) {
      if (reviewMode) {
        showResults();
      } else if (finalMode) {
        showFinalExamResults();
      } else {
        startBossBattle();
      }
      return;
    }

    currentIndex += 1;
    renderQuestion();
  }

  function startBossBattle() {
    lives = STARTING_LIVES;
    bossHealth = BOSS_MAX_HEALTH;
    bossQuestionIndex = 0;
    bossAnswered = false;
    bossOutcome = null;
    showScreen("boss");
    renderBossQuestion();
  }

  function getCurrentBossQuestion() {
    if (bossQuestionIndex >= bossQuestions.length) {
      const eligible = subjectQuestions.filter((question) => question.difficulty !== "fácil");
      bossQuestions.push(...createQuestionBag(eligible, {
        mode: "boss",
        subject: selectedSubject,
        count: BOSS_QUESTION_LIMIT,
        excludeIds: [
          ...sessionQuestions.map((question) => question.id),
          ...bossQuestions.map((question) => question.id)
        ]
      }));
    }

    return bossQuestions[bossQuestionIndex];
  }

  function renderBossQuestion() {
    const question = getCurrentBossQuestion();
    const reward = REWARDS[question.difficulty];

    bossAnswered = false;
    elements.bossName.textContent = BOSS_NAMES[selectedSubject];
    elements.bossSubject.textContent = selectedSubject;
    elements.bossQuestionCounter.textContent = `Ataque ${bossQuestionIndex + 1}`;
    elements.bossTopicBadge.textContent = question.topic;
    elements.bossDifficultyBadge.textContent = question.difficulty;
    elements.bossDifficultyBadge.className = `badge ${reward.className}`;
    elements.bossQuestionTitle.textContent = question.question;
    elements.bossAttackIcon.textContent = "⚔️";
    elements.bossAttackIcon.className = "mine-block boss-attack-icon block-gold";
    elements.bossFeedbackPanel.hidden = true;
    elements.bossFeedbackPanel.className = "feedback-panel";
    elements.bossNextButton.hidden = true;
    createOptionButtons(elements.bossOptionsList, question, answerBossQuestion);
    recordQuestionUse("boss", question);
    updateBossHud();
  }

  function answerBossQuestion(selectedIndex) {
    if (bossAnswered) {
      return;
    }

    bossAnswered = true;
    const question = getCurrentBossQuestion();
    const isCorrect = markAnswer(elements.bossOptionsList, question, selectedIndex);

    if (isCorrect) {
      const reward = awardQuestion(question);
      bossHealth = Math.max(0, bossHealth - 1);
      elements.bossFeedbackTitle.textContent = `Golpe certeiro! -1 de vida do Boss, +${reward.xp} XP e 1 ${reward.label}.`;
      elements.bossAttackIcon.textContent = bossHealth === 0 ? "👑" : "💥";
      elements.bossAttackIcon.classList.add("mined");
    } else {
      recordMistake(question, selectedIndex);
      elements.bossFeedbackTitle.textContent = `O Boss contra-atacou. Resposta correta: ${question.options[question.answer]}`;
      elements.bossFeedbackPanel.classList.add("is-wrong");
      elements.bossAttackIcon.textContent = "🛡️";
      elements.bossAttackIcon.classList.add("broken");
    }

    elements.bossFeedbackExplanation.textContent = question.explanation;
    elements.bossFeedbackPanel.hidden = false;
    elements.bossNextButton.textContent = bossHealth === 0 || lives === 0
      ? "Ver resultado"
      : "Próximo ataque →";
    elements.bossNextButton.hidden = false;
    updateBossHud();
    elements.bossNextButton.focus();
  }

  function updateBossHud() {
    const hearts = "❤️ ".repeat(lives).trim();
    const healthPercentage = (bossHealth / BOSS_MAX_HEALTH) * 100;

    elements.bossHealthValue.textContent = `${bossHealth}/${BOSS_MAX_HEALTH}`;
    elements.bossHealthBar.style.width = `${healthPercentage}%`;
    elements.bossPlayerLives.textContent = lives > 0 ? hearts : "💔 0";
    elements.bossPlayerLives.setAttribute("aria-label", `${lives} ${lives === 1 ? "vida" : "vidas"}`);
  }

  function goToNextBossQuestion() {
    if (!bossAnswered) {
      return;
    }

    if (bossHealth === 0 || lives === 0) {
      bossOutcome = bossHealth === 0 ? "defeated" : "lost";
      showResults();
      return;
    }

    bossQuestionIndex += 1;
    renderBossQuestion();
  }

  function getPendingReviewEntries(subject) {
    return Object.values(playerProgress.wrongQuestions)
      .filter((item) => item.subject === subject)
      .sort((a, b) => b.count - a.count || a.question.localeCompare(b.question, "pt-BR"));
  }

  function renderReviewCorrectedQuestions() {
    elements.reviewCorrectedList.replaceChildren();

    if (reviewCorrectedQuestions.length === 0) {
      elements.reviewCorrectedList.append(createProgressEmptyState("Nenhuma questão foi dominada nesta tentativa."));
      return;
    }

    reviewCorrectedQuestions.forEach((question) => {
      const card = document.createElement("article");
      const topic = document.createElement("span");
      const title = document.createElement("strong");

      card.className = "review-corrected-card";
      topic.textContent = question.topic;
      title.textContent = question.question;
      card.append(topic, title);
      elements.reviewCorrectedList.append(card);
    });
  }

  function renderReviewProblemTopics(pendingEntries) {
    elements.reviewProblemTopics.replaceChildren();
    const topicMap = new Map();

    pendingEntries.forEach((item) => {
      const current = topicMap.get(item.topic) || { errors: 0, questions: 0 };
      current.errors += item.count;
      current.questions += 1;
      topicMap.set(item.topic, current);
    });

    const topics = [...topicMap.entries()]
      .map(([topic, values]) => ({ topic, ...values }))
      .sort((a, b) => b.errors - a.errors || b.questions - a.questions || a.topic.localeCompare(b.topic, "pt-BR"));

    if (topics.length === 0) {
      elements.reviewProblemTopics.append(createProgressEmptyState("Ótimo trabalho: não restaram temas pendentes nesta matéria."));
      return;
    }

    topics.slice(0, 5).forEach((item, index) => {
      const row = document.createElement("article");
      const rank = document.createElement("span");
      const content = document.createElement("div");
      const title = document.createElement("strong");
      const details = document.createElement("small");
      const count = document.createElement("b");

      row.className = "error-ranking-row review-topic-row";
      rank.textContent = String(index + 1).padStart(2, "0");
      title.textContent = item.topic;
      details.textContent = `${item.questions} ${item.questions === 1 ? "questão pendente" : "questões pendentes"}`;
      count.textContent = `${item.errors} ${item.errors === 1 ? "erro acumulado" : "erros acumulados"}`;
      content.append(title, details);
      row.append(rank, content, count);
      elements.reviewProblemTopics.append(row);
    });
  }

  function showReviewResults() {
    lastMistakes = [...currentMistakes];
    const pendingEntries = getPendingReviewEntries(selectedSubject);
    const correctedTotal = reviewCorrectedQuestions.length;
    const pendingTotal = pendingEntries.length;

    elements.reviewCorrectedTotal.textContent = String(correctedTotal);
    elements.reviewPendingTotal.textContent = String(pendingTotal);
    elements.reviewResultMessage.textContent = pendingTotal === 0
      ? `Você dominou todas as questões pendentes de ${selectedSubject}.`
      : `${correctedTotal} ${correctedTotal === 1 ? "questão foi corrigida" : "questões foram corrigidas"}; ${pendingTotal} ainda ${pendingTotal === 1 ? "precisa" : "precisam"} de revisão.`;
    elements.reviewRetryButton.disabled = pendingTotal === 0;
    elements.reviewRetryButton.textContent = pendingTotal === 0
      ? "Todas as questões foram dominadas"
      : `Revisar pendentes novamente (${pendingTotal})`;

    renderReviewCorrectedQuestions();
    renderReviewProblemTopics(pendingEntries);
    showScreen("review-result");
  }

  function showFinalExamResults() {
    const total = correctCount + wrongCount;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    saveBestModeScore("final", correctCount);
    elements.finalExamCorrect.textContent = String(correctCount);
    elements.finalExamWrong.textContent = String(wrongCount);
    elements.finalExamPercentage.textContent = `${percentage}%`;
    elements.finalResultMessage.textContent = percentage >= 70
      ? `Bom resultado em ${selectedSubject}. Continue revisando os pontos que errou.`
      : `O simulado mostrou quais temas de ${selectedSubject} precisam de mais revisão.`;
    renderMistakeCards(
      elements.finalExamMistakesList,
      currentMistakes,
      "Simulado perfeito! Nenhuma questão ficou pendente."
    );
    showScreen("final-result");
  }

  function showResults() {
    if (reviewMode) {
      showReviewResults();
      return;
    }

    lastMistakes = [...currentMistakes];
    const total = correctCount + wrongCount;

    saveBestModeScore("mine", xp);

    elements.correctTotal.textContent = String(correctCount);
    elements.wrongTotal.textContent = String(wrongCount);
    elements.xpTotal.textContent = String(xp);
    elements.finalWood.textContent = String(resources.wood);
    elements.finalIron.textContent = String(resources.iron);
    elements.finalDiamond.textContent = String(resources.diamond);

    if (bossOutcome === "defeated") {
      elements.resultIcon.textContent = "👑";
      elements.resultMessage.textContent = `Você derrotou ${BOSS_NAMES[selectedSubject]} e acertou ${correctCount} de ${total} desafios.`;
    } else {
      elements.resultIcon.textContent = "🛡️";
      elements.resultMessage.textContent = `${BOSS_NAMES[selectedSubject]} venceu esta batalha. Revise os erros e tente novamente.`;
    }

    renderMistakeCards(
      elements.mistakesList,
      lastMistakes,
      "Mineração perfeita! Nenhuma questão errada nesta rodada."
    );
    elements.reviewButton.disabled = lastMistakes.length === 0;
    elements.reviewButton.textContent = lastMistakes.length === 0
      ? "Nenhum erro para revisar"
      : `Revisar apenas as erradas (${lastMistakes.length})`;
    showScreen("result");
  }

  function returnToStart() {
    reviewMode = false;
    finalMode = false;
    reviewCorrectedQuestions = [];
    selectedSubject = "";
    subjectQuestions = [];
    sessionQuestions = [];
    bossQuestions = [];
    currentMistakes = [];
    bossOutcome = null;
    cupQuestions = [];
    cupMistakes = [];
    shooterQuestions = [];
    shooterMistakes = [];
    showScreen("start");
    selectGameMode(selectedMode);
  }

  elements.modeButtons.forEach((button) => {
    button.addEventListener("click", () => selectGameMode(button.dataset.gameMode));
  });
  elements.progressButton.addEventListener("click", showProgressScreen);
  elements.progressBackButton.addEventListener("click", returnToStart);
  elements.progressMenuButton.addEventListener("click", returnToStart);
  elements.clearProgressButton.addEventListener("click", clearSavedProgress);
  elements.startButton.addEventListener("click", startSelectedGame);
  elements.nextButton.addEventListener("click", goToNextQuestion);
  elements.bossNextButton.addEventListener("click", goToNextBossQuestion);
  elements.quitButton.addEventListener("click", returnToStart);
  elements.playAgainButton.addEventListener("click", returnToStart);
  elements.reviewButton.addEventListener("click", startMistakeReview);
  elements.reviewRetryButton.addEventListener("click", () => startSavedMistakeReview(selectedSubject));
  elements.reviewMenuButton.addEventListener("click", returnToStart);
  elements.cupNextButton.addEventListener("click", goToNextCupQuestion);
  elements.cupQuitButton.addEventListener("click", returnToStart);
  elements.cupPlayAgainButton.addEventListener("click", startCupGame);
  elements.cupMenuButton.addEventListener("click", returnToStart);
  elements.shooterNextButton.addEventListener("click", goToNextShooterQuestion);
  elements.shooterQuitButton.addEventListener("click", returnToStart);
  elements.shooterPlayAgainButton.addEventListener("click", startShooterGame);
  elements.shooterMenuButton.addEventListener("click", returnToStart);
  elements.finalExamPlayAgainButton.addEventListener("click", startFinalExam);
  elements.finalExamMenuButton.addEventListener("click", returnToStart);

  populateSubjects();
  selectGameMode("mine");
  showScreen("start");
})();
