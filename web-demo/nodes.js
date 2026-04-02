const nodes = {
    entrance: {
        id: 'entrance',
        text: '你站在一片虚空之中。这里没有光，也没有暗；没有声音，也没有寂静。你知道自己进入了众生之门。',
        variants: [
            { condition: { awareness: 0 }, text: '你站在一片虚空之中。这里没有光，也没有暗；没有声音，也没有寂静。你知道自己进入了众生之门。' },
            { condition: { awareness: { min: 1 } }, text: '再次站在这里，你能隐约感受到空间的脉动。这不是虚空，这是等待被感知的存在。' }
        ],
        choices: [
            { text: '观察四周', next: 'observe_space', effect: { awareness: 1 } },
            { text: '向前迈步', next: 'first_step', effect: { entropy: 1 } },
            { text: '闭上眼睛感受', next: 'sense_space', effect: { awareness: 2 } }
        ]
    },
    observe_space: {
        id: 'observe_space',
        text: '你仔细观察着周围。渐渐地，你开始看到一些闪烁的光点——它们像是记忆，又像是可能性。',
        choices: [
            { text: '接近其中一个光点', next: 'approach_light', effect: { awareness: 1, entropy: 1 } },
            { text: '继续观察更多光点', next: 'observe_more', effect: { awareness: 2 } },
            { text: '收回目光', next: 'entrance', effect: {} }
        ]
    },
    first_step: {
        id: 'first_step',
        text: '你迈出了一步。脚下没有实体，但你能感受到某种反馈——仿佛空间本身在回应你的存在。',
        choices: [
            { text: '继续前进', next: 'deep_path', effect: { entropy: 2 } },
            { text: '停下感受脚下', next: 'feel_ground', effect: { awareness: 1, entropy: 1 } },
            { text: '后退一步', next: 'entrance', effect: { entropy: -1 } }
        ]
    },
    sense_space: {
        id: 'sense_space',
        text: '你闭上眼睛，将所有注意力集中在感知上。你开始听到——不是用耳朵，而是用存在本身——无数的声音在同时低语。',
        choices: [
            { text: '倾听其中一个声音', next: 'listen_voice', effect: { awareness: 2 } },
            { text: '尝试同时感知所有声音', next: 'overwhelm', effect: { awareness: 1, entropy: 3 } },
            { text: '退回观察状态', next: 'observe_space', effect: { entropy: -1 } }
        ]
    },
    approach_light: {
        id: 'approach_light',
        text: '你接近了那个光点。它开始变得清晰——你看到了一个片段，一段记忆，一个可能的你。',
        choices: [
            { text: '触碰它', next: 'touch_memory', effect: { awareness: 2, entropy: 2 } },
            { text: '观察它但不触碰', next: 'watch_memory', effect: { awareness: 3 } },
            { text: '寻找另一个光点', next: 'observe_more', effect: { entropy: 1 } }
        ]
    },
    deep_path: {
        id: 'deep_path',
        text: '你不断前进。周围的空间开始发生变化——你能感受到方向感正在建立，某种结构正在形成。',
        choices: [
            { text: '加速前进', next: 'rush_forward', effect: { entropy: 3 } },
            { text: '放慢脚步感受变化', next: 'feel_change', effect: { awareness: 2, entropy: 1 } },
            { text: '停下来思考', next: 'pause_thinking', effect: { awareness: 1 } }
        ]
    },
    listen_voice: {
        id: 'listen_voice',
        text: '你专注于那个声音。它在说什么？是疑问，是陈述，还是某种你尚未理解的语言？你越听，越觉得这个声音很熟悉。',
        choices: [
            { text: '尝试回应', next: 'respond_voice', effect: { awareness: 2, entropy: 2 } },
            { text: '继续倾听', next: 'listen_deeper', effect: { awareness: 3 } },
            { text: '转向另一个声音', next: 'sense_space', effect: { entropy: 1 } }
        ]
    }
};

function getNodeText(node, state) {
    if (node.variants) {
        for (const variant of node.variants) {
            if (checkCondition(variant.condition, state)) {
                return variant.text;
            }
        }
    }
    return node.text;
}

function checkCondition(condition, state) {
    for (const [key, value] of Object.entries(condition)) {
        if (typeof value === 'object') {
            if (value.min !== undefined && state[key] < value.min) return false;
            if (value.max !== undefined && state[key] > value.max) return false;
        } else {
            if (state[key] !== value) return false;
        }
    }
    return true;
}