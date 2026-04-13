import { QuizEngine, QUESTIONS } from './logic/scoring.js';

const engine = new QuizEngine();
let currentQuestionIndex = 0;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options');
const questionCountText = document.getElementById('question-count');
const progressFill = document.getElementById('progress');
const quizContainer = document.getElementById('quiz-container');
const resultContainer = document.getElementById('result-container');
const personalityName = document.getElementById('personality-name');
const personalityDesc = document.getElementById('personality-desc');
const allocationData = document.getElementById('allocation-data');
const riskSlider = document.getElementById('risk-slider');

function renderQuestion() {
    const question = QUESTIONS[currentQuestionIndex];
    questionText.textContent = question.text;
    questionCountText.textContent = `問題 ${currentQuestionIndex + 1} / ${QUESTIONS.length}`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / QUESTIONS.length) * 100}%`;

    optionsContainer.innerHTML = '';
    question.options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option.text;
        btn.onclick = () => handleAnswer(option.score);
        optionsContainer.appendChild(btn);
    });
}

function handleAnswer(score) {
    engine.submitAnswer(QUESTIONS[currentQuestionIndex].id, score);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    const result = engine.calculateResult();
    quizContainer.style.display = 'none';
    resultContainer.style.display = 'block';

    if (result.type === 'CONTRADICTORY') {
        renderContradictoryResult(result);
        return;
    }

    renderPersonalityResult(result);
}

function renderPersonalityResult(result) {
    personalityName.textContent = result.name;
    personalityDesc.textContent = result.description;
    updateAllocationUI(result.allocation);

    riskSlider.oninput = (e) => {
        const adjusted = engine.getAdjustedAllocation(result, parseInt(e.target.value));
        updateAllocationUI(adjusted);
    };
}

function renderContradictoryResult(result) {
    personalityName.textContent = '性格羅盤不確定';
    personalityDesc.textContent = result.message;
    allocationData.innerHTML = '<p class="text-dim">由於您的選擇較為矛盾，無法提供準確配置建議。</p>';
    riskSlider.disabled = true;
}

function updateAllocationUI(allocation) {
    allocationData.innerHTML = `
        <div style="display: flex; gap: 4px; height: 12px; border-radius: 6px; overflow: hidden; margin-bottom: 20px;">
            <div style="width: ${allocation.lowRisk}%; background: var(--accent);"></div>
            <div style="width: ${allocation.moderateRisk}%; background: var(--primary-glow);"></div>
            <div style="width: ${allocation.highRisk}%; background: var(--secondary-glow);"></div>
        </div>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; font-size: 0.8rem;">
            <div><span style="color: var(--accent);">●</span> 低風險 ${allocation.lowRisk}%</div>
            <div><span style="color: var(--primary-glow);">●</span> 中風險 ${allocation.moderateRisk}%</div>
            <div><span style="color: var(--secondary-glow);">●</span> 高風險 ${allocation.highRisk}%</div>
        </div>
    `;
}

// Start
renderQuestion();
