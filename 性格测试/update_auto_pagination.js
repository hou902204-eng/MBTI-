const fs = require('fs');

const cssPath = '/Users/yinxinghao/Desktop/性格测试/style.css';
let css = fs.readFileSync(cssPath, 'utf8');
if (!css.includes('.flash-glow')) {
  css += `\n
.flash-glow {
  animation: barFlash 0.5s ease-out;
}
@keyframes barFlash {
  0% { box-shadow: 0 0 5px var(--accent-color); filter: brightness(1); }
  50% { box-shadow: 0 0 20px var(--accent-color); filter: brightness(1.5); }
  100% { box-shadow: 0 0 0 transparent; filter: brightness(1); }
}\n`;
  fs.writeFileSync(cssPath, css);
}

const jsPath = '/Users/yinxinghao/Desktop/性格测试/script.js';
let js = fs.readFileSync(jsPath, 'utf8');

// Add prevPageBtn declaration
js = js.replace(/const nextPageBtn = document\.getElementById\('next-page-btn'\);/, `const prevPageBtn = document.getElementById('prev-page-btn');\nconst nextPageBtn = document.getElementById('next-page-btn');`);

// Add setupPrevPage to init()
js = js.replace(/setupNextPage\(\);/, `setupNextPage();\n  setupPrevPage();`);

// Add setupPrevPage function
const prevPageFunc = `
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
        
        const listContainer = document.getElementById('quiz-view');
        const offset = listContainer.getBoundingClientRect().top + window.scrollY - 40;
        window.scrollTo({ top: offset, behavior: 'smooth' });
        
        questionListContainer.classList.remove('fade-out');
        questionListContainer.classList.add('fade-in');
      }, 400);
    }
  });
}
`;
if (!js.includes('setupPrevPage() {')) {
  js = js.replace(/function setupNextPage\(\) \{/, prevPageFunc + '\nfunction setupNextPage() {');
}

// Update renderPage to toggle prevPageBtn visibility
js = js.replace(/  if \(currentPage \* QUESTIONS_PER_PAGE \+ QUESTIONS_PER_PAGE >= questions\.length\) \{/g, `  if (prevPageBtn) {
    if (currentPage > 0) {
      prevPageBtn.classList.remove('hidden');
    } else {
      prevPageBtn.classList.add('hidden');
    }
  }
  
  if (currentPage * QUESTIONS_PER_PAGE + QUESTIONS_PER_PAGE >= questions.length) {`);

// Update Auto-scroll logic to auto-advance
const oldAutoScroll = `        if (scrollTimeoutId) clearTimeout(scrollTimeoutId);
        scrollTimeoutId = setTimeout(() => {
          let nextUnansweredIndex = -1;
          for (let j = startIdx; j < endIdx; j++) {
            if (userAnswers[j] === null) {
              nextUnansweredIndex = j;
              break;
            }
          }
          
          if (nextUnansweredIndex !== -1) {
            focusQuestion(nextUnansweredIndex, true);
          } else {
            const allItems = document.querySelectorAll('.question-item');
            allItems.forEach(item => {
              item.classList.remove('focused');
              item.classList.add('blurred');
            });
            nextPageBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 300);`;

const newAutoScroll = `        if (scrollTimeoutId) clearTimeout(scrollTimeoutId);
        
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
        }`;

js = js.replace(oldAutoScroll, newAutoScroll);

fs.writeFileSync(jsPath, js);
console.log('Update finished.');
