const fs = require('fs');
const path = require('path');

const jsFile = '/Users/yinxinghao/Desktop/性格测试/script.js';
let content = fs.readFileSync(jsFile, 'utf8');

// 1. Add focusQuestion function
const focusQuestionFunc = `
function focusQuestion(targetIndex, shouldScroll = true) {
  const allItems = document.querySelectorAll('.question-item');
  allItems.forEach(item => {
    if (item.id === \`question-\${targetIndex}\`) {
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

function updateProgress() {`;
content = content.replace(/function updateProgress\(\) \{/, focusQuestionFunc);

// 2. Add event listeners to itemDiv in renderPage
const itemDivCreation = `    const itemDiv = document.createElement('div');
    itemDiv.className = 'question-item';
    itemDiv.id = \`question-\${i}\`;
    
    itemDiv.addEventListener('click', () => {
      if (itemDiv.classList.contains('blurred')) {
        focusQuestion(i, true);
      }
    });
    itemDiv.addEventListener('mouseenter', () => {
      if (itemDiv.classList.contains('blurred')) {
        focusQuestion(i, false);
      }
    });`;
content = content.replace(/    const itemDiv = document\.createElement\('div'\);\s*itemDiv\.className = 'question-item';\s*itemDiv\.id = `question-\$\{i\}`;/, itemDivCreation);

// 3. Update the auto-scroll logic
const oldAutoScroll = `          if (nextUnansweredIndex !== -1) {
            const nextNode = document.getElementById(\`question-\${nextUnansweredIndex}\`);
            if (nextNode) {
              nextNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          } else {
            // All answered on current page, scroll to next page button
            nextPageBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }`;

const newAutoScroll = `          if (nextUnansweredIndex !== -1) {
            focusQuestion(nextUnansweredIndex, true);
          } else {
            const allItems = document.querySelectorAll('.question-item');
            allItems.forEach(item => {
              item.classList.remove('focused');
              item.classList.add('blurred');
            });
            nextPageBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }`;
content = content.replace(oldAutoScroll, newAutoScroll);

// 4. Initialize focus at the end of renderPage
const initFocus = `  }
  
  let firstUnanswered = -1;
  for (let j = startIdx; j < endIdx; j++) {
    if (userAnswers[j] === null) {
      firstUnanswered = j;
      break;
    }
  }
  if (firstUnanswered === -1) firstUnanswered = startIdx;
  focusQuestion(firstUnanswered, false);
  
  if (currentPage * QUESTIONS_PER_PAGE + QUESTIONS_PER_PAGE >= questions.length) {`;
content = content.replace(/  \}\s*if \(currentPage \* QUESTIONS_PER_PAGE \+ QUESTIONS_PER_PAGE >= questions\.length\) \{/, initFocus);

fs.writeFileSync(jsFile, content);
console.log('script.js updated with Tunnel Vision.');
