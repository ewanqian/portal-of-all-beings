let gameState = {
    awareness: 0,
    entropy: 0,
    alignment: null,
    currentNode: 'entrance'
};

const skills = {
    observe: { name: '观察', effect: { awareness: 1 } },
    listen: { name: '倾听', effect: { awareness: 1 } },
    sense: { name: '感受', effect: { awareness: 2 } },
    touch: { name: '接触', effect: { awareness: 1, entropy: 1 } },
    approach: { name: '接近', effect: { entropy: 1 } },
    wait: { name: '停留', effect: { entropy: -1 } },
    record: { name: '记录', effect: { awareness: 1 } },
    interpret: { name: '理解', effect: { awareness: 2 } },
    doubt: { name: '怀疑', effect: { entropy: 2 } }
};

function initGame() {
    renderNode();
    updateStatusBar();
    setupSkillButtons();
}

function renderNode() {
    const node = nodes[gameState.currentNode];
    const sceneText = document.getElementById('scene-text');
    const choicesContainer = document.getElementById('choices-container');
    
    sceneText.textContent = getNodeText(node, gameState);
    sceneText.classList.remove('fade-in');
    void sceneText.offsetWidth;
    sceneText.classList.add('fade-in');
    
    choicesContainer.innerHTML = '';
    node.choices.forEach((choice, index) => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.textContent = choice.text;
        btn.style.animationDelay = `${index * 0.1}s`;
        btn.addEventListener('click', () => makeChoice(choice));
        choicesContainer.appendChild(btn);
    });
}

function makeChoice(choice) {
    applyEffect(choice.effect);
    gameState.currentNode = choice.next;
    updateStatusBar();
    renderNode();
}

function applyEffect(effect) {
    if (effect.awareness) {
        gameState.awareness += effect.awareness;
    }
    if (effect.entropy) {
        gameState.entropy += effect.entropy;
    }
    if (effect.alignment) {
        gameState.alignment = effect.alignment;
    }
    
    gameState.awareness = Math.max(0, gameState.awareness);
    gameState.entropy = Math.max(0, gameState.entropy);
}

function updateStatusBar() {
    document.getElementById('awareness').textContent = gameState.awareness;
    document.getElementById('entropy').textContent = gameState.entropy;
    document.getElementById('alignment').textContent = gameState.alignment || '-';
}

function setupSkillButtons() {
    document.querySelectorAll('.skill-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const skillKey = btn.dataset.skill;
            const skill = skills[skillKey];
            if (skill) {
                applyEffect(skill.effect);
                updateStatusBar();
                showSkillFeedback(skill.name);
            }
        });
    });
}

function showSkillFeedback(skillName) {
    const sceneText = document.getElementById('scene-text');
    const originalText = sceneText.textContent;
    sceneText.textContent = `你使用了「${skillName}」...`;
    setTimeout(() => {
        sceneText.textContent = originalText;
    }, 1000);
}

document.addEventListener('DOMContentLoaded', initGame);