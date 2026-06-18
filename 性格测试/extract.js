const fs = require('fs');
const path = require('path');

const srcPath = '/Users/yinxinghao/Desktop/bigfive-web-master/packages/questions/src/data/zh-cn/questions.ts';
let content = fs.readFileSync(srcPath, 'utf-8');

// Convert TS module export to Node.js module export
content = content.replace('export default questions', 'module.exports = questions;');

const tmpPath = path.join(__dirname, 'tmp_questions.js');
fs.writeFileSync(tmpPath, content);

const rawQuestions = require('./tmp_questions.js');

const resultsMap = {
  "INTJ": { title: "建筑师 (独立与逻辑的结合)", traits: ["深思熟虑", "战略眼光", "高度自律", "理性客观", "不随波逐流"] },
  "INTP": { title: "逻辑学家 (抽象与随性的结合)", traits: ["热爱理论", "思维发散", "随性自由", "探索真理", "随遇而安"] },
  "ENTJ": { title: "指挥官 (外向与计划的结合)", traits: ["果断坚决", "效率至上", "掌控全局", "目标导向", "执行力强"] },
  "ENTP": { title: "辩论家 (外向与多变的结合)", traits: ["思维敏捷", "充满好奇", "灵活应变", "创新突破", "喜爱挑战"] },
  "INFJ": { title: "提倡者 (同理与计划的结合)", traits: ["深刻共情", "洞察力强", "坚定信念", "追求意义", "关怀他人"] },
  "INFP": { title: "调停者 (同理与随性的结合)", traits: ["内心丰富", "同理心强", "忠于价值观", "诗意浪漫", "温柔随和"] },
  "ENFJ": { title: "主人公 (社交与共情的结合)", traits: ["充满魅力", "激励他人", "善解人意", "热心助人", "极具感染力"] },
  "ENFP": { title: "竞选者 (热情与想象的结合)", traits: ["热情洋溢", "自由灵魂", "灵感迸发", "善于交际", "追求多样化"] },
  "ISTJ": { title: "物流师 (务实与计划的结合)", traits: ["务实可靠", "注重细节", "恪守规则", "责任感强", "井然有序"] },
  "ISFJ": { title: "守卫者 (务实与同理的结合)", traits: ["温暖体贴", "默默奉献", "极具耐心", "记忆力强", "忠诚可靠"] },
  "ESTJ": { title: "总经理 (外向与秩序的结合)", traits: ["秩序维护者", "执行力强", "实事求是", "传统坚守", "直言不讳"] },
  "ESFJ": { title: "执政官 (社交与秩序的结合)", traits: ["热情好客", "关注他人需求", "重视和谐", "极具社交天赋", "尽职尽责"] },
  "ISTP": { title: "鉴赏家 (实干与随性的结合)", traits: ["动手能力强", "冷静观察", "随遇而安", "注重实效", "临危不乱"] },
  "ISFP": { title: "探险家 (随性与同理的结合)", traits: ["活在当下", "温和内敛", "灵活多变", "审美敏锐", "享受自由"] },
  "ESTP": { title: "企业家 (外向与实干的结合)", traits: ["冒险精神", "行动派", "适应力强", "享受生活", "直率坦诚"] },
  "ESFP": { title: "表演者 (热情与活力的结合)", traits: ["充满活力", "乐于分享", "平易近人", "极具感染力", "随性乐观"] }
};

const finalQuestions = rawQuestions.map(q => {
  let dimension = '';
  let valPlus = '';
  let valMinus = '';

  switch (q.domain) {
    case 'E':
      dimension = 'E-I';
      valPlus = 'E';
      valMinus = 'I';
      break;
    case 'O':
      dimension = 'S-N';
      valPlus = 'N'; // Openness = Intuition
      valMinus = 'S';
      break;
    case 'A':
      dimension = 'T-F';
      valPlus = 'F'; // Agreeableness = Feeling
      valMinus = 'T';
      break;
    case 'C':
      dimension = 'J-P';
      valPlus = 'J'; // Conscientiousness = Judging
      valMinus = 'P';
      break;
    case 'N':
      dimension = 'T-A';
      valPlus = 'T'; // Neuroticism = Turbulent
      valMinus = 'A'; // Assertive
      break;
  }

  // q.keyed 'plus' means agreeing maps to valPlus
  // q.keyed 'minus' means agreeing maps to valMinus
  let opt1Value = q.keyed === 'plus' ? valPlus : valMinus;
  let opt2Value = q.keyed === 'plus' ? valMinus : valPlus;

  return {
    dimension: dimension,
    text: q.text,
    options: [
      { text: "符合", value: opt1Value },
      { text: "不符合", value: opt2Value }
    ]
  };
});

const outContent = `// 自动提取并转换的大五人格题库 (120题)
const questions = ${JSON.stringify(finalQuestions, null, 2)};

// 精简版 16型人格映射
const resultsMap = ${JSON.stringify(resultsMap, null, 2)};
`;

fs.writeFileSync('/Users/yinxinghao/Desktop/性格测试/data.js', outContent);
console.log('Successfully extracted ' + finalQuestions.length + ' questions to data.js');
