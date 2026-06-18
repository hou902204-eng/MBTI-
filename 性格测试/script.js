// State
let currentPage = 0;
const QUESTIONS_PER_PAGE = 10;
let userAnswers = [];
let currentResultData = null;
let scrollTimeoutId = null;

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const moonIcon = document.getElementById('moon-icon');
const sunIcon = document.getElementById('sun-icon');
const body = document.body;

const quizView = document.getElementById('quiz-view');
const resultView = document.getElementById('result-view');
const welcomeView = document.getElementById('welcome-view');
const quizSidebar = document.getElementById('quiz-sidebar');
const resultSidebar = document.getElementById('result-sidebar');
const startTestBtn = document.getElementById('start-test-btn');

const questionListContainer = document.getElementById('question-list-container');
const progressDisplay = document.getElementById('current-step-display');
const totalDisplay = document.getElementById('total-step-display');
const progressBarFill = document.getElementById('progress-bar-fill');

const traitsContainer = document.getElementById('traits-container');
const resultTypeCode = document.getElementById('result-type');
const resultTypeTitle = document.getElementById('result-title');
const retestBtn = document.getElementById('retest-btn');
const prevPageBtn = document.getElementById('prev-page-btn');
const nextPageBtn = document.getElementById('next-page-btn');
const resultNavLinks = document.querySelectorAll('#result-nav-list .nav-link');
const resultTextContainer = document.getElementById('result-text-container');

// Initialization
function init() {
  userAnswers = new Array(questions.length).fill(null);
  if (totalDisplay) {
    totalDisplay.textContent = questions.length;
  }
  updateProgress();
  renderPage();
  setupThemeToggle();
  setupRetest();
  setupNextPage();
  setupPrevPage();
  setupResultNav();
  setupWelcome();
}

function setupWelcome() {
  if (!startTestBtn) return;
  startTestBtn.addEventListener('click', () => {
    welcomeView.classList.add('fade-out');
    
    setTimeout(() => {
      welcomeView.classList.remove('active');
      welcomeView.style.display = 'none';
      
      quizView.classList.add('active');
      quizSidebar.classList.add('active');
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 400);
  });
}

function setupThemeToggle() {
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    body.classList.toggle('light-mode');
    moonIcon.classList.toggle('hidden');
    sunIcon.classList.toggle('hidden');
  });
}

function setupRetest() {
  retestBtn.addEventListener('click', () => {
    currentPage = 0;
    userAnswers.fill(null);
    
    resultView.classList.remove('active');
    resultSidebar.classList.remove('active');
    
    setTimeout(() => {
      welcomeView.style.display = '';
      welcomeView.classList.remove('fade-out');
      welcomeView.classList.add('active');
      
      updateProgress();
      renderPage();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  });
}

function setupResultNav() {
  resultNavLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (!currentResultData) return;
      if (link.classList.contains('active')) return;
      
      // Update active state
      resultNavLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      
      const tab = link.getAttribute('data-tab');
      const newText = currentResultData[tab];
      
      // Fade out
      resultTextContainer.classList.remove('fade-in');
      resultTextContainer.classList.add('fade-out');
      
      setTimeout(() => {
        resultTextContainer.textContent = newText;
        // Fade in
        resultTextContainer.classList.remove('fade-out');
        resultTextContainer.classList.add('fade-in');
      }, 300);
    });
  });
}


function setupPrevPage() {
  if (!prevPageBtn) return;
  prevPageBtn.addEventListener('click', () => {
    if (currentPage > 0) {
      currentPage--;
      
      // Fade out the list
      questionListContainer.classList.remove('fade-in');
      questionListContainer.classList.add('fade-out');
      
      setTimeout(() => {
        renderPage();
        
        setTimeout(() => {
          const quizContainer = document.querySelector('#quiz-view');
          if (quizContainer) {
            quizContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          if (document.activeElement) {
            document.activeElement.blur();
          }
        }, 50);
        
        questionListContainer.classList.remove('fade-out');
        questionListContainer.classList.add('fade-in');
      }, 400);
    }
  });
}

function setupNextPage() {
  nextPageBtn.addEventListener('click', () => {
    const startIdx = currentPage * QUESTIONS_PER_PAGE;
    const endIdx = Math.min(startIdx + QUESTIONS_PER_PAGE, questions.length);
    
    // Validate current page
    for (let i = startIdx; i < endIdx; i++) {
      if (userAnswers[i] === null) {
        // Focus first, then highlight unanswered
        focusQuestion(i, false);
        const itemNode = document.getElementById(`question-${i}`);
        if (itemNode) {
          itemNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
          itemNode.classList.remove('unanswered-highlight');
          void itemNode.offsetWidth; // trigger reflow
          itemNode.classList.add('unanswered-highlight');
        }
        return; // Stop here
      }
    }
    
    // If all answered, go to next page
    currentPage++;
    if (currentPage * QUESTIONS_PER_PAGE >= questions.length) {
      showResult();
    } else {
      // Fade out the list
      questionListContainer.classList.remove('fade-in');
      questionListContainer.classList.add('fade-out');
      
      setTimeout(() => {
        renderPage();
        
        setTimeout(() => {
          const quizContainer = document.querySelector('#quiz-view');
          if (quizContainer) {
            quizContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          if (document.activeElement) {
            document.activeElement.blur();
          }
        }, 50);
        
        // Fade in the new list
        questionListContainer.classList.remove('fade-out');
        questionListContainer.classList.add('fade-in');
      }, 400);
    }
  });
}


function focusQuestion(targetIndex, shouldScroll = true) {
  const allItems = document.querySelectorAll('.question-item');
  allItems.forEach(item => {
    if (item.id === `question-${targetIndex}`) {
      item.classList.remove('blurred');
      item.classList.add('focused');
      if (shouldScroll) {
        item.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      item.classList.remove('focused');
      item.classList.add('blurred');
    }
  });
}

function updateProgress() {
  const answeredCount = userAnswers.filter(a => a !== null).length;
  progressDisplay.textContent = answeredCount;
  progressBarFill.style.width = `${(answeredCount / questions.length) * 100}%`;
}

function renderPage() {
  questionListContainer.innerHTML = '';
  
  const startIdx = currentPage * QUESTIONS_PER_PAGE;
  const endIdx = Math.min(startIdx + QUESTIONS_PER_PAGE, questions.length);
  
  for (let i = startIdx; i < endIdx; i++) {
    const q = questions[i];
    
    const itemDiv = document.createElement('div');
    itemDiv.className = 'question-item';
    itemDiv.id = `question-${i}`;
    
    itemDiv.addEventListener('click', () => {
      if (itemDiv.classList.contains('blurred')) {
        focusQuestion(i, true);
      }
    });
    itemDiv.addEventListener('mouseenter', () => {
      if (itemDiv.classList.contains('blurred')) {
        focusQuestion(i, false);
      }
    });
    
    const title = document.createElement('h2');
    title.className = 'question-title';
    title.textContent = q.text;
    
    const likertContainer = document.createElement('div');
    likertContainer.className = 'likert-scale';
    
    const agreeLabel = document.createElement('span');
    agreeLabel.className = 'likert-label agree';
    agreeLabel.textContent = '同意';
    
    const circlesWrapper = document.createElement('div');
    circlesWrapper.className = 'likert-circles';
    
    const circlesConfig = [
      { size: 'circle-l', colorType: 'circle-agree', weight: 2, dir: 'plus' },
      { size: 'circle-m', colorType: 'circle-agree', weight: 1, dir: 'plus' },
      { size: 'circle-s', colorType: 'circle-neutral', weight: 0, dir: 'neutral' },
      { size: 'circle-m', colorType: 'circle-disagree', weight: 1, dir: 'minus' },
      { size: 'circle-l', colorType: 'circle-disagree', weight: 2, dir: 'minus' }
    ];
    
    const positiveTrait = q.options[0].value;
    const negativeTrait = q.options[1].value;
    
    const circleNodes = [];
    
    circlesConfig.forEach((config, circleIndex) => {
      const circle = document.createElement('div');
      circle.className = `likert-circle ${config.size} ${config.colorType}`;
      
      // Restore state if previously answered
      if (userAnswers[i] && userAnswers[i].circleIndex === circleIndex) {
        circle.classList.add('selected');
      }
      
      circle.addEventListener('click', () => {
        // Clear selection from peers
        circleNodes.forEach(c => c.classList.remove('selected'));
        circle.classList.add('selected');
        
        let targetTrait = null;
        if (config.dir === 'plus') {
          targetTrait = positiveTrait;
        } else if (config.dir === 'minus') {
          targetTrait = negativeTrait;
        }
        
        userAnswers[i] = {
          circleIndex: circleIndex,
          trait: targetTrait,
          weight: config.weight,
          dimension: q.dimension
        };
        
        updateProgress();
        
        // Auto-scroll logic
        if (scrollTimeoutId) clearTimeout(scrollTimeoutId);
        
        let allAnswered = true;
        let nextUnansweredIndex = -1;
        for (let j = startIdx; j < endIdx; j++) {
          if (userAnswers[j] === null) {
            allAnswered = false;
            nextUnansweredIndex = j;
            break;
          }
        }
        
        if (allAnswered) {
          // Visual feedback
          progressBarFill.classList.add('flash-glow');
          setTimeout(() => progressBarFill.classList.remove('flash-glow'), 500);
          
          const allItems = document.querySelectorAll('.question-item');
          allItems.forEach(item => {
            item.classList.remove('focused');
            item.classList.add('blurred');
          });
          
          scrollTimeoutId = setTimeout(() => {
            nextPageBtn.click();
          }, 700);
        } else {
          scrollTimeoutId = setTimeout(() => {
            if (nextUnansweredIndex !== -1) {
              focusQuestion(nextUnansweredIndex, true);
            }
          }, 300);
        }
      });
      
      circleNodes.push(circle);
      circlesWrapper.appendChild(circle);
    });
    
    const disagreeLabel = document.createElement('span');
    disagreeLabel.className = 'likert-label disagree';
    disagreeLabel.textContent = '反对';
    
    likertContainer.appendChild(agreeLabel);
    likertContainer.appendChild(circlesWrapper);
    likertContainer.appendChild(disagreeLabel);
    
    itemDiv.appendChild(title);
    itemDiv.appendChild(likertContainer);
    questionListContainer.appendChild(itemDiv);
  }
  
  let firstUnanswered = -1;
  for (let j = startIdx; j < endIdx; j++) {
    if (userAnswers[j] === null) {
      firstUnanswered = j;
      break;
    }
  }
  if (firstUnanswered === -1) firstUnanswered = startIdx;
  focusQuestion(firstUnanswered, false);
  
  if (prevPageBtn) {
    if (currentPage > 0) {
      prevPageBtn.classList.remove('hidden');
    } else {
      prevPageBtn.classList.add('hidden');
    }
  }
  
  if (currentPage * QUESTIONS_PER_PAGE + QUESTIONS_PER_PAGE >= questions.length) {
    nextPageBtn.textContent = '查看结果';
  } else {
    nextPageBtn.textContent = '下一页';
  }
}

function showResult() {
  // Aggregate scores from userAnswers
  let scores = {
    E: 0, I: 0,
    S: 0, N: 0,
    T: 0, F: 0,
    J: 0, P: 0,
    A_trait: 0, T_trait: 0
  };
  
  userAnswers.forEach(ans => {
    if (ans && ans.trait && ans.weight > 0) {
      if (ans.trait === 'A') {
        scores.A_trait += ans.weight;
      } else if (ans.trait === 'T' && ans.dimension === 'T-A') {
        scores.T_trait += ans.weight;
      } else if (scores[ans.trait] !== undefined) {
        scores[ans.trait] += ans.weight;
      }
    }
  });

  // Calculate MBTI
  const letter1 = scores.E >= scores.I ? 'E' : 'I';
  const letter2 = scores.N >= scores.S ? 'N' : 'S';
  const letter3 = scores.T >= scores.F ? 'T' : 'F';
  const letter4 = scores.J >= scores.P ? 'J' : 'P';
  const suffix = scores.A_trait >= scores.T_trait ? '-A' : '-T';
  
  const baseCode = `${letter1}${letter2}${letter3}${letter4}`;
  const fullCode = `${baseCode}${suffix}`;
  
  const resultData = resultsMap[baseCode] || { 
    title: "未知", 
    traits: ["神秘", "独特", "难以定义"],
    core: "暂无解析",
    interpersonal: "暂无解析",
    career: "暂无解析"
  };
  
  currentResultData = resultData;
  
  resultTypeCode.textContent = fullCode;
  resultTypeTitle.textContent = resultData.title;
  
  traitsContainer.innerHTML = '';
  resultData.traits.forEach(trait => {
    const pill = document.createElement('span');
    pill.className = 'pill-badge';
    pill.textContent = trait;
    traitsContainer.appendChild(pill);
  });
  
  // Set default tab text
  resultNavLinks.forEach(l => l.classList.remove('active'));
  document.querySelector('#result-nav-list .nav-link[data-tab="core"]').classList.add('active');
  resultTextContainer.textContent = resultData.core;
  resultTextContainer.classList.remove('fade-out');
  resultTextContainer.classList.add('fade-in');
  
  quizView.classList.remove('active');
  quizSidebar.classList.remove('active');
  
  setTimeout(() => {
    resultView.classList.add('active');
    resultSidebar.classList.add('active');
  }, 50);
}

// Start application
init();
