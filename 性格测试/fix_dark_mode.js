const fs = require('fs');
const path = require('path');

const cssFile = '/Users/yinxinghao/Desktop/性格测试/style.css';
let css = fs.readFileSync(cssFile, 'utf8');

// Replace variables
css = css.replace(/:root\s*\{[\s\S]*?\}/, `:root {
  /* Light Theme Variables */
  --bg-main: #f3f4f6;
  --bg-gradient: radial-gradient(circle at 15% 50%, rgba(200, 150, 255, 0.4), transparent 50%),
                 radial-gradient(circle at 85% 30%, rgba(100, 200, 255, 0.4), transparent 50%),
                 radial-gradient(circle at 50% 80%, rgba(255, 150, 200, 0.4), transparent 50%);
  --bg-sidebar: #F7F8FA;
  --bg-card: rgba(255, 255, 255, 0.25);
  --bg-card-hover: rgba(255, 255, 255, 0.4);
  --border-color: rgba(255, 255, 255, 0.4);
  --shadow-card: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
  --text-primary: #1A1A1A;
  --text-secondary: rgba(0, 0, 0, 0.6);
  --accent-color: #09090b;
  --accent-text: #ffffff;
  --gradient-avatar: linear-gradient(135deg, #e4e4e7 0%, #a1a1aa 100%);
  --pill-bg: rgba(255, 255, 255, 0.3);
  --pill-text: #1A1A1A;
}`);

css = css.replace(/\.dark-mode\s*\{[\s\S]*?\}/, `.dark-mode {
  /* Dark Theme Variables */
  --bg-main: #0F172A;
  --bg-gradient: radial-gradient(circle at 15% 50%, rgba(30, 27, 75, 0.8), transparent 50%),
                 radial-gradient(circle at 85% 30%, rgba(15, 23, 42, 0.9), transparent 50%),
                 radial-gradient(circle at 50% 80%, rgba(40, 20, 60, 0.6), transparent 50%);
  --bg-sidebar: #121214;
  --bg-card: rgba(15, 23, 42, 0.4);
  --bg-card-hover: rgba(255, 255, 255, 0.1);
  --border-color: rgba(255, 255, 255, 0.08);
  --shadow-card: 0 10px 30px rgba(0, 0, 0, 0.5);
  --text-primary: #F8FAFC;
  --text-secondary: rgba(255, 255, 255, 0.6);
  --accent-color: #ffffff;
  --accent-text: #000000;
  --gradient-avatar: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  --pill-bg: rgba(15, 23, 42, 0.4);
  --pill-text: #F8FAFC;
}`);

css = css.replace(/body\s*\{[\s\S]*?\}/, `body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: var(--bg-main);
  background-image: var(--bg-gradient);
  background-attachment: fixed;
  background-size: cover;
  color: var(--text-primary);
  transition: color 0.3s ease, background-color 0.3s ease;
  line-height: 1.6;
}`);

css = css.replace(/\.sidebar\s*\{[\s\S]*?\}/, `.sidebar {
  flex: 0 0 30%;
  background: var(--bg-card);
  backdrop-filter: blur(20px) saturate(120%);
  -webkit-backdrop-filter: blur(20px) saturate(120%);
  border-left: 1px solid var(--border-color);
  padding: 4rem 3rem;
  position: relative;
  transition: background 0.3s ease, border-color 0.3s ease;
}`);

css = css.replace(/\.question-title\s*\{[\s\S]*?\}/, `.question-title {
  color: var(--text-primary);
  font-size: 2rem;
  font-weight: 500;
  line-height: 1.3;
  margin-bottom: 2rem;
  letter-spacing: -0.03em;
  text-align: center;
}`);

css = css.replace(/\.dark-mode \.question-title\s*\{[\s\S]*?\}/, ``);

css = css.replace(/\.question-item\s*\{[\s\S]*?\}/, `.question-item {
  background: var(--bg-card);
  backdrop-filter: blur(20px) saturate(120%);
  -webkit-backdrop-filter: blur(20px) saturate(120%);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  padding: 32px;
  box-shadow: var(--shadow-card);
  margin-bottom: 24px;
  transition: background 0.4s ease, box-shadow 0.4s ease;
}`);

css = css.replace(/\.dark-mode \.question-item\s*\{[\s\S]*?\}/, ``);

css = css.replace(/\.likert-label\.agree\s*\{[\s\S]*?\}/, `.likert-label.agree {
  color: var(--text-secondary);
  text-align: right;
}`);

css = css.replace(/\.likert-label\.disagree\s*\{[\s\S]*?\}/, `.likert-label.disagree {
  color: var(--text-secondary);
  text-align: left;
}`);

css = css.replace(/\.pill-badge\s*\{[\s\S]*?\}/, `.pill-badge {
  background: var(--pill-bg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: var(--text-primary);
  padding: 0.75rem 1.5rem;
  border-radius: 99px;
  font-size: 1rem;
  font-weight: 500;
  border: 1px solid var(--border-color);
  transition: all 0.2s ease;
}`);

css = css.replace(/\.ghost-btn\s*\{[\s\S]*?\}/, `.ghost-btn {
  width: 100%;
  padding: 1rem;
  background: var(--bg-card);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}`);

css = css.replace(/\.ghost-btn:hover:not\(:disabled\)\s*\{[\s\S]*?\}/, `.ghost-btn:hover:not(:disabled) {
  background: var(--bg-card-hover);
  transform: translateY(-1px);
}`);

css = css.replace(/\.welcome-container\s*\{[\s\S]*?\}/, `.welcome-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 4rem;
  background: var(--bg-card);
  backdrop-filter: blur(20px) saturate(120%);
  -webkit-backdrop-filter: blur(20px) saturate(120%);
  border: 1px solid var(--border-color);
  border-radius: 24px;
  box-shadow: var(--shadow-card);
  max-width: 800px;
  margin: 2rem auto;
  text-align: center;
  transition: opacity 0.4s ease, transform 0.4s ease, background 0.3s ease, border-color 0.3s ease;
}`);

css = css.replace(/\.welcome-heading\s*\{[\s\S]*?\}/, `.welcome-heading {
  font-size: 2.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 3rem;
  letter-spacing: -0.03em;
}`);

css = css.replace(/\.rule-text\s*\{[\s\S]*?\}/, `.rule-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--text-primary);
}`);

css = css.replace(/\.welcome-btn\s*\{[\s\S]*?\}/, `.welcome-btn {
  background: var(--bg-card);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  border-radius: 99px;
  padding: 1.2rem 4rem;
  font-size: 1.2rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1), 0 8px 32px var(--shadow-card);
  animation: pulseGlow 3s infinite alternate;
}`);

css = css.replace(/\.welcome-btn:hover\s*\{[\s\S]*?\}/, `.welcome-btn:hover {
  transform: scale(1.05);
  background: var(--bg-card-hover);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2), 0 12px 40px rgba(0, 0, 0, 0.2);
}`);

// remove the hardcoded pulseGlow
css = css.replace(/@keyframes pulseGlow\s*\{[\s\S]*?\}/, '');

fs.writeFileSync(cssFile, css);
console.log('style.css updated for dynamic CSS variables and dark mode fixes.');
