// 定义音频元素
const correctSound = new Audio('correct.mp3');
const incorrectSound = new Audio('incorrect.mp3');

const questions = [
    '1 + 1 = 2',
    '1 + 2 = 3',
    '1 + 3 = 4',
    '2 - 1 = 1',
    '3 - 1 = 2',
    '2 + 1 = 3',
    '2 + 2 = 4',
    '3 + 2 = 5',
    '4 + 2 = 6',
    '2 + 5 = 7'
]; 


let currentQuestionIndex = 0;
let score = 0;
const scorePerQuestion = 10;

function displayQuestion() {
    const questionElement = document.getElementById('question');
    const hintContainer = document.getElementById('hint-container');
    const question = questions[currentQuestionIndex];
    const [expression] = question.split(' = ');
    questionElement.textContent = expression;
    
    // Show orange hints
    showOrangeHints(expression);
}

function showOrangeHints(expression) {
    const hintContainer = document.getElementById('hint-container');
    hintContainer.innerHTML = '';
    
    // Parse the expression to get numbers and operator
    const match = expression.match(/(\d+)\s*([+-])\s*(\d+)/);
    if (!match) return;
    
    const [, leftNum, operator, rightNum] = match;
    const leftCount = parseInt(leftNum);
    const rightCount = parseInt(rightNum);
    
    // Create left side oranges
    const leftGroup = document.createElement('div');
    leftGroup.className = 'orange-group';
    for (let i = 0; i < leftCount; i++) {
        const orange = document.createElement('div');
        orange.className = 'orange';
        orange.style.setProperty('--i', i);
        leftGroup.appendChild(orange);
    }
    
    // Create operator
    const operatorElement = document.createElement('div');
    operatorElement.className = 'operator';
    operatorElement.textContent = operator === '+' ? '+' : '-';
    
    // Create right side oranges
    const rightGroup = document.createElement('div');
    rightGroup.className = 'orange-group';
    for (let i = 0; i < rightCount; i++) {
        const orange = document.createElement('div');
        orange.className = 'orange';
        orange.style.setProperty('--i', i + leftCount);
        rightGroup.appendChild(orange);
    }
    
    // Add to container
    hintContainer.appendChild(leftGroup);
    hintContainer.appendChild(operatorElement);
    hintContainer.appendChild(rightGroup);
    
    // For subtraction questions, add visual indication
    if (operator === '-') {
        hintContainer.style.position = 'relative';
        // Add a subtle animation to show subtraction
        setTimeout(() => {
            const rightOranges = rightGroup.querySelectorAll('.orange');
            rightOranges.forEach((orange, index) => {
                setTimeout(() => {
                    orange.style.opacity = '0.3';
                    orange.style.transform = 'scale(0.8)';
                }, index * 100);
            });
        }, 500);
    }
}

function updateScoreDisplay() {
    const scoreElement = document.getElementById('score');
    scoreElement.textContent = Math.round(score);
}

function checkAnswer() {
    const answerInput = document.getElementById('answer');
    const resultElement = document.getElementById('result');
    const question = questions[currentQuestionIndex];
    const [expression, correctAnswer] = question.split(' = ');
    const userAnswer = answerInput.value;

    if (parseInt(userAnswer) === parseInt(correctAnswer)) {
        correctSound.play();
        score += scorePerQuestion;
        updateScoreDisplay();
resultElement.textContent = '✅ 答对啦！太棒了！'; 
        resultElement.className = 'correct';
    } else {
        incorrectSound.play();
resultElement.textContent = '❌ 答错了哦，再试试！';
        resultElement.className = 'incorrect';
        return;
    }

    // 显示下一题或结束画面
    currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
    if (currentQuestionIndex === 0) {
        showEndScreen();
    } else {
        displayQuestion();
    }
    answerInput.value = '';
}

function showEndScreen() {
    const questionElement = document.getElementById('question');
    const answerInput = document.getElementById('answer');
    const submitButton = document.getElementById('submit');
    const resultElement = document.getElementById('result');
    const scoreboardElement = document.getElementById('scoreboard');

    questionElement.textContent = '所有题目已完成！';
    answerInput.style.display = 'none';
    submitButton.style.display = 'none';
    resultElement.innerHTML = `🎉 最终得分: ${Math.round(score)} 分`;
    resultElement.className = 'correct';

    const replayButton = document.createElement('button');
    replayButton.textContent = '再玩一次';
    replayButton.addEventListener('click', () => {
        currentQuestionIndex = 0;
        score = 0;
        updateScoreDisplay();
        answerInput.style.display = 'inline';
        submitButton.style.display = 'inline';
        displayQuestion();
        resultElement.textContent = '';
        document.getElementById('hint-container').innerHTML = '';
        replayButton.remove();
    });
    document.body.appendChild(replayButton);
}

// 绑定提交按钮事件
const submitButton = document.getElementById('submit');
submitButton.addEventListener('click', checkAnswer);

// 显示第一题
window.onload = displayQuestion;
