module.exports = [
"[project]/src/lib/tarot-data.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "drawRandomCards",
    ()=>drawRandomCards,
    "getCardById",
    ()=>getCardById,
    "getMajorArcana",
    ()=>getMajorArcana,
    "getMinorArcana",
    ()=>getMinorArcana,
    "tarotCards",
    ()=>tarotCards
]);
const tarotCards = [
    // 大阿卡纳 (22张)
    {
        id: 0,
        name: '愚者',
        nameEn: 'The Fool',
        arcana: 'major',
        number: 0,
        uprightMeaning: '新的开始、自发性、冒险精神、纯真无邪',
        reversedMeaning: '鲁莽冲动、缺乏计划、天真幼稚、逃避责任',
        keywords: [
            '新开始',
            '冒险',
            '自由',
            '纯真'
        ],
        description: '愚者代表无限的可能性，站在悬崖边上，背负行囊，准备踏上未知的旅程。',
        image: '/images/cards/00-fool.jpg'
    },
    {
        id: 1,
        name: '魔术师',
        nameEn: 'The Magician',
        arcana: 'major',
        number: 1,
        uprightMeaning: '意志力、技巧、能力、专注、创造力',
        reversedMeaning: '操纵、欺骗、技艺不精、潜力未发挥',
        keywords: [
            '意志力',
            '创造',
            '技巧',
            '专注'
        ],
        description: '魔术师拥有四种元素的工具，象征将意念转化为现实的能力。',
        image: '/images/cards/01-magician.jpg'
    },
    {
        id: 2,
        name: '女祭司',
        nameEn: 'The High Priestess',
        arcana: 'major',
        number: 2,
        uprightMeaning: '直觉、神秘、潜意识、内在智慧',
        reversedMeaning: '隐藏的动机、表面知识、压抑直觉',
        keywords: [
            '直觉',
            '神秘',
            '智慧',
            '内在'
        ],
        description: '女祭司坐于两柱之间，代表潜意识与直觉的守护者。',
        image: '/images/cards/02-high-priestess.jpg'
    },
    {
        id: 3,
        name: '女皇',
        nameEn: 'The Empress',
        arcana: 'major',
        number: 3,
        uprightMeaning: '丰饶、母性、创造力、自然、繁荣',
        reversedMeaning: '依赖、窒息、创意阻碍、资源匮乏',
        keywords: [
            '丰饶',
            '母性',
            '自然',
            '创造'
        ],
        description: '女皇象征自然界的丰盛与孕育生命的力量，代表物质世界的繁荣。',
        image: '/images/cards/03-empress.jpg'
    },
    {
        id: 4,
        name: '皇帝',
        nameEn: 'The Emperor',
        arcana: 'major',
        number: 4,
        uprightMeaning: '权威、结构、控制、父性、稳定',
        reversedMeaning: '专制、僵化、控制欲过强、缺乏纪律',
        keywords: [
            '权威',
            '秩序',
            '稳定',
            '父性'
        ],
        description: '皇帝坐于宝座之上，代表世俗的权力与秩序的建立者。',
        image: '/images/cards/04-emperor.jpg'
    },
    {
        id: 5,
        name: '教皇',
        nameEn: 'The Hierophant',
        arcana: 'major',
        number: 5,
        uprightMeaning: '传统、信仰、教育、指导、精神权威',
        reversedMeaning: '挑战传统、个人信仰、叛逆',
        keywords: [
            '传统',
            '信仰',
            '教育',
            '指引'
        ],
        description: '教皇代表传统、宗教与精神指导，连接神圣与世俗的桥梁。',
        image: '/images/cards/05-hierophant.jpg'
    },
    {
        id: 6,
        name: '恋人',
        nameEn: 'The Lovers',
        arcana: 'major',
        number: 6,
        uprightMeaning: '爱情、和谐、关系、价值观、选择',
        reversedMeaning: '失调、不平衡、不一致、价值观冲突',
        keywords: [
            '爱情',
            '选择',
            '和谐',
            '关系'
        ],
        description: '恋人牌象征重要的选择与人际关系的连结，代表心灵的结合。',
        image: '/images/cards/06-lovers.jpg'
    },
    {
        id: 7,
        name: '战车',
        nameEn: 'The Chariot',
        arcana: 'major',
        number: 7,
        uprightMeaning: '意志力、胜利、控制、决心、自律',
        reversedMeaning: '失控、缺乏方向、攻击性、障碍',
        keywords: [
            '胜利',
            '意志',
            '控制',
            '前进'
        ],
        description: '战车代表通过意志力与自律克服障碍，驾驭对立的力量向前进。',
        image: '/images/cards/07-chariot.jpg'
    },
    {
        id: 8,
        name: '力量',
        nameEn: 'Strength',
        arcana: 'major',
        number: 8,
        uprightMeaning: '内在力量、勇气、耐心、柔和的控制',
        reversedMeaning: '软弱、自我怀疑、能量消耗、缺乏信心',
        keywords: [
            '力量',
            '勇气',
            '耐心',
            '温柔'
        ],
        description: '力量牌展示温柔驯服野兽，代表内在的精神力量胜过蛮力。',
        image: '/images/cards/08-strength.jpg'
    },
    {
        id: 9,
        name: '隐士',
        nameEn: 'The Hermit',
        arcana: 'major',
        number: 9,
        uprightMeaning: '内省、孤独、指引、智慧、内在搜寻',
        reversedMeaning: '孤立、孤独感、退缩、迷失',
        keywords: [
            '内省',
            '孤独',
            '智慧',
            '指引'
        ],
        description: '隐士独自站于山顶，手持灯笼，为他人指引道路，象征内在智慧。',
        image: '/images/cards/09-hermit.jpg'
    },
    {
        id: 10,
        name: '命运之轮',
        nameEn: 'Wheel of Fortune',
        arcana: 'major',
        number: 10,
        uprightMeaning: '命运、转机、循环、好运、人生转折',
        reversedMeaning: '坏运气、抗拒变化、打断循环',
        keywords: [
            '命运',
            '转机',
            '循环',
            '机遇'
        ],
        description: '命运之轮代表生命中的起伏轮回，象征变化与宇宙的循环力量。',
        image: '/images/cards/10-wheel.jpg'
    },
    {
        id: 11,
        name: '正义',
        nameEn: 'Justice',
        arcana: 'major',
        number: 11,
        uprightMeaning: '公正、真相、因果、法律、平衡',
        reversedMeaning: '不公平、不诚实、逃避责任',
        keywords: [
            '公正',
            '真相',
            '平衡',
            '因果'
        ],
        description: '正义牌代表公正与平衡，每个行动都会带来相应的结果。',
        image: '/images/cards/11-justice.jpg'
    },
    {
        id: 12,
        name: '倒吊人',
        nameEn: 'The Hanged Man',
        arcana: 'major',
        number: 12,
        uprightMeaning: '暂停、放弃、新视角、牺牲、等待',
        reversedMeaning: '拖延、抵抗、无谓牺牲',
        keywords: [
            '暂停',
            '新视角',
            '牺牲',
            '等待'
        ],
        description: '倒吊人以不同角度看世界，代表主动选择暂停以获得新的洞见。',
        image: '/images/cards/12-hanged-man.jpg'
    },
    {
        id: 13,
        name: '死神',
        nameEn: 'Death',
        arcana: 'major',
        number: 13,
        uprightMeaning: '结束、转变、过渡、放手、新生',
        reversedMeaning: '抗拒改变、停滞不前、无法放手',
        keywords: [
            '转变',
            '结束',
            '新生',
            '放手'
        ],
        description: '死神牌代表转变与蜕变，旧事物的终结为新生命腾出空间。',
        image: '/images/cards/13-death.jpg'
    },
    {
        id: 14,
        name: '节制',
        nameEn: 'Temperance',
        arcana: 'major',
        number: 14,
        uprightMeaning: '平衡、耐心、调和、节制、目的',
        reversedMeaning: '不平衡、过度、缺乏长远眼光',
        keywords: [
            '平衡',
            '耐心',
            '调和',
            '节制'
        ],
        description: '节制天使将水在两个杯子间流动，象征和谐与平衡的炼金术。',
        image: '/images/cards/14-temperance.jpg'
    },
    {
        id: 15,
        name: '恶魔',
        nameEn: 'The Devil',
        arcana: 'major',
        number: 15,
        uprightMeaning: '束缚、物质主义、阴影、依附、限制',
        reversedMeaning: '解脱束缚、拒绝诱惑、重获自由',
        keywords: [
            '束缚',
            '物质',
            '阴影',
            '诱惑'
        ],
        description: '恶魔代表我们被物质欲望和恐惧所束缚，但锁链其实可以自行解开。',
        image: '/images/cards/15-devil.jpg'
    },
    {
        id: 16,
        name: '塔',
        nameEn: 'The Tower',
        arcana: 'major',
        number: 16,
        uprightMeaning: '突变、混乱、启示、觉醒、解放',
        reversedMeaning: '灾难延迟、避免灾难、恐惧变化',
        keywords: [
            '突变',
            '混乱',
            '觉醒',
            '解放'
        ],
        description: '高塔被闪电击中，代表突然的变化与旧结构的崩塌，为真实建立空间。',
        image: '/images/cards/16-tower.jpg'
    },
    {
        id: 17,
        name: '星星',
        nameEn: 'The Star',
        arcana: 'major',
        number: 17,
        uprightMeaning: '希望、信念、更新、宁静、灵感',
        reversedMeaning: '绝望、失去信念、悲观',
        keywords: [
            '希望',
            '信念',
            '更新',
            '宁静'
        ],
        description: '星星牌代表风暴后的希望与治愈，带来平静与对未来的信念。',
        image: '/images/cards/17-star.jpg'
    },
    {
        id: 18,
        name: '月亮',
        nameEn: 'The Moon',
        arcana: 'major',
        number: 18,
        uprightMeaning: '幻觉、恐惧、潜意识、混乱、梦境',
        reversedMeaning: '混乱消散、恐惧释放、真相揭露',
        keywords: [
            '幻觉',
            '恐惧',
            '潜意识',
            '梦境'
        ],
        description: '月亮照耀着未知的路，代表潜意识的深处与幻觉的领域。',
        image: '/images/cards/18-moon.jpg'
    },
    {
        id: 19,
        name: '太阳',
        nameEn: 'The Sun',
        arcana: 'major',
        number: 19,
        uprightMeaning: '成功、活力、喜悦、自信、正能量',
        reversedMeaning: '暂时失败、过度乐观、缺乏活力',
        keywords: [
            '成功',
            '喜悦',
            '活力',
            '光明'
        ],
        description: '太阳照耀一切，代表喜悦、成功与生命力，是最积极的牌之一。',
        image: '/images/cards/19-sun.jpg'
    },
    {
        id: 20,
        name: '审判',
        nameEn: 'Judgement',
        arcana: 'major',
        number: 20,
        uprightMeaning: '反思、内在召唤、赦免、觉醒',
        reversedMeaning: '自我怀疑、拒绝改变、无法原谅自己',
        keywords: [
            '觉醒',
            '反思',
            '召唤',
            '赦免'
        ],
        description: '审判代表更高层次的召唤与觉醒，对过去的整合与解脱。',
        image: '/images/cards/20-judgement.jpg'
    },
    {
        id: 21,
        name: '世界',
        nameEn: 'The World',
        arcana: 'major',
        number: 21,
        uprightMeaning: '完成、整合、成就、旅程终点、圆满',
        reversedMeaning: '未完成、缺乏完结、停滞',
        keywords: [
            '完成',
            '成就',
            '圆满',
            '整合'
        ],
        description: '世界牌代表一个完整旅程的终点，所有元素的和谐整合，圆满完成。',
        image: '/images/cards/21-world.jpg'
    },
    // 小阿卡纳 - 权杖组 (14张)
    {
        id: 22,
        name: '权杖王牌',
        nameEn: 'Ace of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 1,
        uprightMeaning: '灵感、新事业、潜力、创意火花',
        reversedMeaning: '创意阻塞、延迟、缺乏动力',
        keywords: [
            '灵感',
            '潜力',
            '新开始',
            '热情'
        ],
        description: '权杖王牌代表创造力与激情的新开始，充满无限可能的火花。',
        image: '/images/cards/wands-01.jpg'
    },
    {
        id: 23,
        name: '权杖二',
        nameEn: 'Two of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 2,
        uprightMeaning: '计划未来、进展、决策、发现',
        reversedMeaning: '恐惧未知、缺乏计划、拖延',
        keywords: [
            '计划',
            '远见',
            '决策',
            '探索'
        ],
        description: '权杖二代表站在制高点俯瞰世界，计划下一步的大胆行动。',
        image: '/images/cards/wands-02.jpg'
    },
    {
        id: 24,
        name: '权杖三',
        nameEn: 'Three of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 3,
        uprightMeaning: '扩展、远见、海外机会、等待结果',
        reversedMeaning: '障碍、延迟、缺乏远见',
        keywords: [
            '扩展',
            '远见',
            '机遇',
            '等待'
        ],
        description: '权杖三代表目光投向远方，等待自己的船队归航，象征远大抱负。',
        image: '/images/cards/wands-03.jpg'
    },
    {
        id: 25,
        name: '权杖四',
        nameEn: 'Four of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 4,
        uprightMeaning: '庆祝、和谐、家庭、里程碑',
        reversedMeaning: '家庭矛盾、缺乏稳定、庆典延迟',
        keywords: [
            '庆祝',
            '和谐',
            '家庭',
            '稳定'
        ],
        description: '权杖四代表庆典与里程碑，象征稳固的基础与共同的欢庆。',
        image: '/images/cards/wands-04.jpg'
    },
    {
        id: 26,
        name: '权杖五',
        nameEn: 'Five of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 5,
        uprightMeaning: '冲突、竞争、挑战、不同意见',
        reversedMeaning: '避免冲突、内在冲突、解决争端',
        keywords: [
            '冲突',
            '竞争',
            '挑战',
            '摩擦'
        ],
        description: '权杖五代表多方意见的碰撞与竞争，需要在混乱中找到方向。',
        image: '/images/cards/wands-05.jpg'
    },
    {
        id: 27,
        name: '权杖六',
        nameEn: 'Six of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 6,
        uprightMeaning: '胜利、成功、公众认可、自信',
        reversedMeaning: '私下成功、虚假胜利、傲慢',
        keywords: [
            '胜利',
            '成功',
            '认可',
            '自信'
        ],
        description: '权杖六代表获得胜利后的凯旋，得到众人的认可与赞扬。',
        image: '/images/cards/wands-06.jpg'
    },
    {
        id: 28,
        name: '权杖七',
        nameEn: 'Seven of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 7,
        uprightMeaning: '挑战、竞争、坚守立场、防御',
        reversedMeaning: '放弃、不知所措、被压倒',
        keywords: [
            '防御',
            '坚持',
            '挑战',
            '竞争'
        ],
        description: '权杖七代表在压力下坚守自己的阵地，面对挑战不退缩。',
        image: '/images/cards/wands-07.jpg'
    },
    {
        id: 29,
        name: '权杖八',
        nameEn: 'Eight of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 8,
        uprightMeaning: '速度、行动、飞速进展、旅行',
        reversedMeaning: '延迟、挫折、内在排列',
        keywords: [
            '速度',
            '行动',
            '进展',
            '旅行'
        ],
        description: '权杖八代表快速的进展与行动力，事情飞速向前推进。',
        image: '/images/cards/wands-08.jpg'
    },
    {
        id: 30,
        name: '权杖九',
        nameEn: 'Nine of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 9,
        uprightMeaning: '韧性、勇气、坚持、试验',
        reversedMeaning: '偏执、顽固、疲惫',
        keywords: [
            '韧性',
            '坚持',
            '防备',
            '疲惫'
        ],
        description: '权杖九代表经历重重考验后的坚守，伤痕累累却仍然挺立。',
        image: '/images/cards/wands-09.jpg'
    },
    {
        id: 31,
        name: '权杖十',
        nameEn: 'Ten of Wands',
        arcana: 'minor',
        suit: 'wands',
        number: 10,
        uprightMeaning: '重担、责任、努力工作、压力',
        reversedMeaning: '卸下重担、委派任务、自由',
        keywords: [
            '重担',
            '责任',
            '压力',
            '努力'
        ],
        description: '权杖十代表承担过多责任与压力，需要学会分担与放下。',
        image: '/images/cards/wands-10.jpg'
    },
    {
        id: 32,
        name: '权杖侍从',
        nameEn: 'Page of Wands',
        arcana: 'minor',
        suit: 'wands',
        uprightMeaning: '探索、兴奋、发现、自由精神',
        reversedMeaning: '缺乏方向、拖延、创意阻碍',
        keywords: [
            '探索',
            '热情',
            '发现',
            '活力'
        ],
        description: '权杖侍从充满热情与好奇心，准备探索新的可能性。',
        image: '/images/cards/wands-page.jpg'
    },
    {
        id: 33,
        name: '权杖骑士',
        nameEn: 'Knight of Wands',
        arcana: 'minor',
        suit: 'wands',
        uprightMeaning: '能量、激情、大胆冒险、冲动',
        reversedMeaning: '鲁莽、愤怒、冲动行事',
        keywords: [
            '能量',
            '激情',
            '冒险',
            '冲动'
        ],
        description: '权杖骑士充满火热的激情与行动力，勇往直前不计后果。',
        image: '/images/cards/wands-knight.jpg'
    },
    {
        id: 34,
        name: '权杖王后',
        nameEn: 'Queen of Wands',
        arcana: 'minor',
        suit: 'wands',
        uprightMeaning: '勇气、自信、独立、社交魅力',
        reversedMeaning: '自我怀疑、嫉妒、依赖',
        keywords: [
            '勇气',
            '自信',
            '独立',
            '魅力'
        ],
        description: '权杖王后散发着自信与热情，是充满魅力与领导力的女性象征。',
        image: '/images/cards/wands-queen.jpg'
    },
    {
        id: 35,
        name: '权杖国王',
        nameEn: 'King of Wands',
        arcana: 'minor',
        suit: 'wands',
        uprightMeaning: '自然领袖、远见、企业家、荣誉',
        reversedMeaning: '独断专行、不成熟、期望过高',
        keywords: [
            '领袖',
            '远见',
            '企业家',
            '荣誉'
        ],
        description: '权杖国王是充满远见的自然领袖，以热情与创意引领他人。',
        image: '/images/cards/wands-king.jpg'
    },
    // 小阿卡纳 - 圣杯组 (14张)
    {
        id: 36,
        name: '圣杯王牌',
        nameEn: 'Ace of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 1,
        uprightMeaning: '新感情、直觉、创造力、压倒性的情感',
        reversedMeaning: '情感阻塞、空虚、感情受阻',
        keywords: [
            '新感情',
            '爱',
            '直觉',
            '创造力'
        ],
        description: '圣杯王牌代表情感与直觉的新开始，爱的涌现与心灵的开放。',
        image: '/images/cards/cups-01.jpg'
    },
    {
        id: 37,
        name: '圣杯二',
        nameEn: 'Two of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 2,
        uprightMeaning: '统一、伙伴关系、相互吸引、连结',
        reversedMeaning: '关系失衡、误解、失去连结',
        keywords: [
            '伙伴',
            '统一',
            '爱情',
            '连结'
        ],
        description: '圣杯二代表两人之间的美好连结与相互吸引，爱情的和谐相遇。',
        image: '/images/cards/cups-02.jpg'
    },
    {
        id: 38,
        name: '圣杯三',
        nameEn: 'Three of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 3,
        uprightMeaning: '庆祝、友谊、创造力、社交',
        reversedMeaning: '过度放纵、闲话、孤立',
        keywords: [
            '庆祝',
            '友谊',
            '社交',
            '欢乐'
        ],
        description: '圣杯三代表友谊与共同庆祝，充满喜悦的社交与情感分享。',
        image: '/images/cards/cups-03.jpg'
    },
    {
        id: 39,
        name: '圣杯四',
        nameEn: 'Four of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 4,
        uprightMeaning: '沉思、冷漠、重新审视、机会',
        reversedMeaning: '走出冷漠、新动力、接受机会',
        keywords: [
            '沉思',
            '冷漠',
            '内省',
            '不满'
        ],
        description: '圣杯四代表情感上的冷漠与沉思，或许正错过面前的机会。',
        image: '/images/cards/cups-04.jpg'
    },
    {
        id: 40,
        name: '圣杯五',
        nameEn: 'Five of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 5,
        uprightMeaning: '失落、遗憾、失望、悲伤',
        reversedMeaning: '接受失去、向前看、宽恕',
        keywords: [
            '失落',
            '遗憾',
            '悲伤',
            '过去'
        ],
        description: '圣杯五代表专注于失去的东西，而忽视了仍然存在的美好。',
        image: '/images/cards/cups-05.jpg'
    },
    {
        id: 41,
        name: '圣杯六',
        nameEn: 'Six of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 6,
        uprightMeaning: '怀旧、回忆、童年、天真无邪',
        reversedMeaning: '活在过去、不切实际的怀念',
        keywords: [
            '怀旧',
            '童年',
            '天真',
            '回忆'
        ],
        description: '圣杯六代表对过去美好时光的怀念，童年的天真与纯粹情感。',
        image: '/images/cards/cups-06.jpg'
    },
    {
        id: 42,
        name: '圣杯七',
        nameEn: 'Seven of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 7,
        uprightMeaning: '幻象、选择、幻想、意志力',
        reversedMeaning: '清晰、清醒地做选择、务实',
        keywords: [
            '幻象',
            '选择',
            '幻想',
            '迷惑'
        ],
        description: '圣杯七代表面临众多选择与幻象，需要辨别现实与幻想。',
        image: '/images/cards/cups-07.jpg'
    },
    {
        id: 43,
        name: '圣杯八',
        nameEn: 'Eight of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 8,
        uprightMeaning: '失望的离开、放弃、寻找真相',
        reversedMeaning: '坚持、害怕失去、无休止的漂泊',
        keywords: [
            '离开',
            '放弃',
            '寻找',
            '转变'
        ],
        description: '圣杯八代表主动放弃已有的一切，踏上寻找更深意义的旅程。',
        image: '/images/cards/cups-08.jpg'
    },
    {
        id: 44,
        name: '圣杯九',
        nameEn: 'Nine of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 9,
        uprightMeaning: '满足、感恩、愿望实现、享乐',
        reversedMeaning: '不满足、物质主义、欲望未实现',
        keywords: [
            '满足',
            '愿望',
            '享乐',
            '感恩'
        ],
        description: '圣杯九被称为"愿望之牌"，代表物质与情感上的满足与喜悦。',
        image: '/images/cards/cups-09.jpg'
    },
    {
        id: 45,
        name: '圣杯十',
        nameEn: 'Ten of Cups',
        arcana: 'minor',
        suit: 'cups',
        number: 10,
        uprightMeaning: '神圣爱、幸福家庭、和谐、结合',
        reversedMeaning: '幸福破裂、价值观不一致、争吵',
        keywords: [
            '幸福',
            '家庭',
            '和谐',
            '圆满'
        ],
        description: '圣杯十代表情感上的圆满与家庭的和谐幸福，彩虹下的美满。',
        image: '/images/cards/cups-10.jpg'
    },
    {
        id: 46,
        name: '圣杯侍从',
        nameEn: 'Page of Cups',
        arcana: 'minor',
        suit: 'cups',
        uprightMeaning: '创意开始、直觉消息、好奇心',
        reversedMeaning: '情感不成熟、逃避情感',
        keywords: [
            '创意',
            '直觉',
            '消息',
            '好奇'
        ],
        description: '圣杯侍从代表带来情感消息与创意灵感，充满好奇与感性。',
        image: '/images/cards/cups-page.jpg'
    },
    {
        id: 47,
        name: '圣杯骑士',
        nameEn: 'Knight of Cups',
        arcana: 'minor',
        suit: 'cups',
        uprightMeaning: '浪漫、魅力、想象力、美',
        reversedMeaning: '不切实际、嫉妒、情绪化',
        keywords: [
            '浪漫',
            '魅力',
            '想象',
            '追求'
        ],
        description: '圣杯骑士是浪漫的追求者，以诗意与想象力追随内心的渴望。',
        image: '/images/cards/cups-knight.jpg'
    },
    {
        id: 48,
        name: '圣杯王后',
        nameEn: 'Queen of Cups',
        arcana: 'minor',
        suit: 'cups',
        uprightMeaning: '富有同情心、关怀、情感安全',
        reversedMeaning: '情绪不稳定、依赖、压抑情感',
        keywords: [
            '同情',
            '关怀',
            '直觉',
            '情感'
        ],
        description: '圣杯王后是充满同情心与直觉的情感守护者，温柔而深邃。',
        image: '/images/cards/cups-queen.jpg'
    },
    {
        id: 49,
        name: '圣杯国王',
        nameEn: 'King of Cups',
        arcana: 'minor',
        suit: 'cups',
        uprightMeaning: '情感平衡、慷慨、外交、有魅力',
        reversedMeaning: '情绪操控、不稳定、封闭',
        keywords: [
            '平衡',
            '慷慨',
            '外交',
            '智慧'
        ],
        description: '圣杯国王掌握情感的智慧，在内在深度与外在平衡间游刃有余。',
        image: '/images/cards/cups-king.jpg'
    },
    // 小阿卡纳 - 宝剑组 (14张)
    {
        id: 50,
        name: '宝剑王牌',
        nameEn: 'Ace of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 1,
        uprightMeaning: '突破、清晰、锐利思维、真相',
        reversedMeaning: '混乱、残忍、不公平',
        keywords: [
            '突破',
            '清晰',
            '真相',
            '思维'
        ],
        description: '宝剑王牌代表智识的突破与清晰，斩断迷雾的利剑。',
        image: '/images/cards/swords-01.jpg'
    },
    {
        id: 51,
        name: '宝剑二',
        nameEn: 'Two of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 2,
        uprightMeaning: '困难的选择、犹豫不决、僵局',
        reversedMeaning: '优柔寡断、信息超载、混乱',
        keywords: [
            '选择',
            '僵局',
            '平衡',
            '困难'
        ],
        description: '宝剑二代表面临两难抉择，暂时用平衡来回避无法做出的决定。',
        image: '/images/cards/swords-02.jpg'
    },
    {
        id: 52,
        name: '宝剑三',
        nameEn: 'Three of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 3,
        uprightMeaning: '心碎、悲伤、痛苦、悲痛',
        reversedMeaning: '负面自我对话、缓慢恢复、接受',
        keywords: [
            '心碎',
            '悲伤',
            '痛苦',
            '失去'
        ],
        description: '宝剑三代表深刻的情感创伤，心灵被三把剑刺穿的悲伤。',
        image: '/images/cards/swords-03.jpg'
    },
    {
        id: 53,
        name: '宝剑四',
        nameEn: 'Four of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 4,
        uprightMeaning: '休息、恢复、沉思、平静',
        reversedMeaning: '恢复活动、烦躁不安、精疲力竭',
        keywords: [
            '休息',
            '恢复',
            '沉思',
            '平静'
        ],
        description: '宝剑四代表在战斗之间的必要休整，静止以恢复力量。',
        image: '/images/cards/swords-04.jpg'
    },
    {
        id: 54,
        name: '宝剑五',
        nameEn: 'Five of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 5,
        uprightMeaning: '冲突、分歧、失败、赢得不光荣的胜利',
        reversedMeaning: '和解、过去的怨恨、改变',
        keywords: [
            '冲突',
            '失败',
            '争论',
            '后悔'
        ],
        description: '宝剑五代表不惜一切代价的胜利，但胜者也未必是真正的赢家。',
        image: '/images/cards/swords-05.jpg'
    },
    {
        id: 55,
        name: '宝剑六',
        nameEn: 'Six of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 6,
        uprightMeaning: '过渡、离开、前进、平静',
        reversedMeaning: '逃避、无法移动、抵制改变',
        keywords: [
            '过渡',
            '旅行',
            '离开',
            '平静'
        ],
        description: '宝剑六代表离开困难处境，向着更平静的水域过渡。',
        image: '/images/cards/swords-06.jpg'
    },
    {
        id: 56,
        name: '宝剑七',
        nameEn: 'Seven of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 7,
        uprightMeaning: '欺骗、背叛、策略、独自行动',
        reversedMeaning: '揭露秘密、悔过、说出真相',
        keywords: [
            '欺骗',
            '策略',
            '背叛',
            '独行'
        ],
        description: '宝剑七代表悄悄行事或欺骗性的策略，需要警惕周围的不诚实。',
        image: '/images/cards/swords-07.jpg'
    },
    {
        id: 57,
        name: '宝剑八',
        nameEn: 'Eight of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 8,
        uprightMeaning: '限制、囚禁、无助、自我设限',
        reversedMeaning: '自我解脱、找到出路、释放',
        keywords: [
            '限制',
            '无助',
            '囚禁',
            '困境'
        ],
        description: '宝剑八代表被自己的恐惧与思维所困，其实限制往往来自内心。',
        image: '/images/cards/swords-08.jpg'
    },
    {
        id: 58,
        name: '宝剑九',
        nameEn: 'Nine of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 9,
        uprightMeaning: '焦虑、担忧、恐惧、噩梦',
        reversedMeaning: '内在骚动、深层恐惧、面对阴暗面',
        keywords: [
            '焦虑',
            '噩梦',
            '担忧',
            '恐惧'
        ],
        description: '宝剑九代表深夜的焦虑与恐惧，往往比现实更为严重的心理折磨。',
        image: '/images/cards/swords-09.jpg'
    },
    {
        id: 59,
        name: '宝剑十',
        nameEn: 'Ten of Swords',
        arcana: 'minor',
        suit: 'swords',
        number: 10,
        uprightMeaning: '痛苦的终结、背刺、危机、损失',
        reversedMeaning: '恢复、再生、抵制不可避免的终结',
        keywords: [
            '终结',
            '痛苦',
            '失败',
            '新生'
        ],
        description: '宝剑十代表最终的失败与痛苦，但黎明终将来临，新生在痛苦后开始。',
        image: '/images/cards/swords-10.jpg'
    },
    {
        id: 60,
        name: '宝剑侍从',
        nameEn: 'Page of Swords',
        arcana: 'minor',
        suit: 'swords',
        uprightMeaning: '新想法、好奇心、渴求知识、真相',
        reversedMeaning: '信息谎言、草率行事、说话冲动',
        keywords: [
            '好奇',
            '警觉',
            '思维',
            '知识'
        ],
        description: '宝剑侍从充满好奇与求知欲，敏锐地观察和收集信息。',
        image: '/images/cards/swords-page.jpg'
    },
    {
        id: 61,
        name: '宝剑骑士',
        nameEn: 'Knight of Swords',
        arcana: 'minor',
        suit: 'swords',
        uprightMeaning: '雄心、行动力、驱动、勇气',
        reversedMeaning: '鲁莽、攻击性、仓促',
        keywords: [
            '雄心',
            '行动',
            '勇气',
            '冲动'
        ],
        description: '宝剑骑士以闪电般的速度与锐利的思维行动，但有时过于鲁莽。',
        image: '/images/cards/swords-knight.jpg'
    },
    {
        id: 62,
        name: '宝剑王后',
        nameEn: 'Queen of Swords',
        arcana: 'minor',
        suit: 'swords',
        uprightMeaning: '独立、不偏不倚、清晰交流',
        reversedMeaning: '冷漠、残忍、悲观',
        keywords: [
            '独立',
            '清晰',
            '公正',
            '智慧'
        ],
        description: '宝剑王后以敏锐的智慧与清晰的判断力著称，不被情感蒙蔽。',
        image: '/images/cards/swords-queen.jpg'
    },
    {
        id: 63,
        name: '宝剑国王',
        nameEn: 'King of Swords',
        arcana: 'minor',
        suit: 'swords',
        uprightMeaning: '智识力量、权威、真相、公平',
        reversedMeaning: '专制、操控、残忍',
        keywords: [
            '智识',
            '权威',
            '公平',
            '真相'
        ],
        description: '宝剑国王是以理性与公正治国的智慧领袖，清晰明确地做出决断。',
        image: '/images/cards/swords-king.jpg'
    },
    // 小阿卡纳 - 星币组 (14张)
    {
        id: 64,
        name: '星币王牌',
        nameEn: 'Ace of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 1,
        uprightMeaning: '新机遇、繁荣、物质开始、潜力',
        reversedMeaning: '错失机遇、不足的计划',
        keywords: [
            '机遇',
            '繁荣',
            '物质',
            '潜力'
        ],
        description: '星币王牌代表物质世界的新开始，财富与稳定的种子。',
        image: '/images/cards/pentacles-01.jpg'
    },
    {
        id: 65,
        name: '星币二',
        nameEn: 'Two of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 2,
        uprightMeaning: '多任务、时间管理、优先排序、适应',
        reversedMeaning: '过度承诺、失衡、混乱',
        keywords: [
            '平衡',
            '灵活',
            '多任务',
            '适应'
        ],
        description: '星币二代表在多个事务间保持平衡，灵活应对生活的起伏。',
        image: '/images/cards/pentacles-02.jpg'
    },
    {
        id: 66,
        name: '星币三',
        nameEn: 'Three of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 3,
        uprightMeaning: '团队合作、学习、实施',
        reversedMeaning: '缺乏团队精神、不协调、各自为政',
        keywords: [
            '团队',
            '合作',
            '技艺',
            '学习'
        ],
        description: '星币三代表通过合作与精湛技艺完成共同目标。',
        image: '/images/cards/pentacles-03.jpg'
    },
    {
        id: 67,
        name: '星币四',
        nameEn: 'Four of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 4,
        uprightMeaning: '控制、稳定、安全、保守',
        reversedMeaning: '贪婪、物质主义、自我保护',
        keywords: [
            '控制',
            '稳定',
            '保守',
            '吝啬'
        ],
        description: '星币四代表紧握财富与控制，有时过于执着于保有已得到的东西。',
        image: '/images/cards/pentacles-04.jpg'
    },
    {
        id: 68,
        name: '星币五',
        nameEn: 'Five of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 5,
        uprightMeaning: '财务损失、贫困、孤立、担忧',
        reversedMeaning: '从贫困中恢复、精神贫困、孤立',
        keywords: [
            '贫困',
            '损失',
            '担忧',
            '孤立'
        ],
        description: '星币五代表物质或精神上的匮乏，但帮助往往就在不远处。',
        image: '/images/cards/pentacles-05.jpg'
    },
    {
        id: 69,
        name: '星币六',
        nameEn: 'Six of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 6,
        uprightMeaning: '给予、接受、分享财富、慷慨',
        reversedMeaning: '自私、债务、权力不平衡',
        keywords: [
            '慷慨',
            '给予',
            '分享',
            '平衡'
        ],
        description: '星币六代表财富的流动与分享，给予与接受之间的平衡。',
        image: '/images/cards/pentacles-06.jpg'
    },
    {
        id: 70,
        name: '星币七',
        nameEn: 'Seven of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 7,
        uprightMeaning: '长期视野、持久性、投资、可持续性',
        reversedMeaning: '缺乏长远规划、有限的回报',
        keywords: [
            '耐心',
            '投资',
            '成长',
            '等待'
        ],
        description: '星币七代表辛勤耕耘后等待收获，评估长期投资的回报。',
        image: '/images/cards/pentacles-07.jpg'
    },
    {
        id: 71,
        name: '星币八',
        nameEn: 'Eight of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 8,
        uprightMeaning: '勤奋、重复技能、专注',
        reversedMeaning: '工作狂、缺乏质量、追求捷径',
        keywords: [
            '勤奋',
            '技艺',
            '专注',
            '学习'
        ],
        description: '星币八代表通过不断练习与专注达到精通，工匠精神的体现。',
        image: '/images/cards/pentacles-08.jpg'
    },
    {
        id: 72,
        name: '星币九',
        nameEn: 'Nine of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 9,
        uprightMeaning: '丰盈、舒适、自给自足、财务独立',
        reversedMeaning: '过度工作、物质炫耀、依赖',
        keywords: [
            '丰盈',
            '独立',
            '舒适',
            '成就'
        ],
        description: '星币九代表通过自己的努力获得物质上的丰盈与独立自足。',
        image: '/images/cards/pentacles-09.jpg'
    },
    {
        id: 73,
        name: '星币十',
        nameEn: 'Ten of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        number: 10,
        uprightMeaning: '财富、财务安全、家庭、长期成功',
        reversedMeaning: '暂时失败、家庭不和、缺乏稳定',
        keywords: [
            '财富',
            '家族',
            '传承',
            '圆满'
        ],
        description: '星币十代表世代传承的财富与家族的圆满，物质世界的最高成就。',
        image: '/images/cards/pentacles-10.jpg'
    },
    {
        id: 74,
        name: '星币侍从',
        nameEn: 'Page of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        uprightMeaning: '表现、财务机遇、新职业技能',
        reversedMeaning: '缺乏进展、学业困难、资金问题',
        keywords: [
            '机遇',
            '学习',
            '实践',
            '专注'
        ],
        description: '星币侍从代表对实际技能与物质成就的渴望，专注地学习与实践。',
        image: '/images/cards/pentacles-page.jpg'
    },
    {
        id: 75,
        name: '星币骑士',
        nameEn: 'Knight of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        uprightMeaning: '努力工作、生产力、常规、保守主义',
        reversedMeaning: '自满、无聊、感觉停滞',
        keywords: [
            '努力',
            '可靠',
            '耐心',
            '责任'
        ],
        description: '星币骑士是可靠与勤奋的典范，踏实稳健地朝目标前进。',
        image: '/images/cards/pentacles-knight.jpg'
    },
    {
        id: 76,
        name: '星币王后',
        nameEn: 'Queen of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        uprightMeaning: '务实、有母性、聪明的商人、奢华',
        reversedMeaning: '工作与生活不平衡、财务不独立',
        keywords: [
            '务实',
            '丰盈',
            '关怀',
            '繁荣'
        ],
        description: '星币王后将物质丰盈与温暖关怀融为一体，是大地母亲的象征。',
        image: '/images/cards/pentacles-queen.jpg'
    },
    {
        id: 77,
        name: '星币国王',
        nameEn: 'King of Pentacles',
        arcana: 'minor',
        suit: 'pentacles',
        uprightMeaning: '财富、商业、领导力、安全、成功',
        reversedMeaning: '固执、物质主义、腐败',
        keywords: [
            '财富',
            '领导',
            '安全',
            '成功'
        ],
        description: '星币国王是物质世界的成功典范，以智慧与稳健的领导力创造财富。',
        image: '/images/cards/pentacles-king.jpg'
    }
];
const getCardById = (id)=>tarotCards.find((c)=>c.id === id);
const getMajorArcana = ()=>tarotCards.filter((c)=>c.arcana === 'major');
const getMinorArcana = (suit)=>suit ? tarotCards.filter((c)=>c.arcana === 'minor' && c.suit === suit) : tarotCards.filter((c)=>c.arcana === 'minor');
const drawRandomCards = (count, allowReversed = true)=>{
    const shuffled = [
        ...tarotCards
    ].sort(()=>Math.random() - 0.5);
    return shuffled.slice(0, count).map((card)=>({
            ...card,
            reversed: allowReversed ? Math.random() > 0.5 : false
        }));
};
}),
"[project]/src/components/tarot/TarotCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TarotCardComponent",
    ()=>TarotCardComponent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/utils.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
const sizeMap = {
    sm: 'w-20 h-32',
    md: 'w-28 h-44',
    lg: 'w-36 h-56'
};
function TarotCardComponent({ card, isRevealed = false, onClick, size = 'md', showName = true }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('cursor-pointer perspective-1000', sizeMap[size]),
        onClick: onClick,
        whileHover: {
            scale: 1.05,
            y: -4
        },
        whileTap: {
            scale: 0.97
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
            className: "relative w-full h-full",
            style: {
                transformStyle: 'preserve-3d'
            },
            animate: {
                rotateY: isRevealed ? 0 : 180
            },
            transition: {
                duration: 0.6,
                ease: 'easeInOut'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('absolute inset-0 rounded-xl overflow-hidden backface-hidden', 'bg-gradient-to-b from-purple-900 to-indigo-950', 'border-2 border-gold-400/60 shadow-lg card-glow', card.reversed && 'rotate-180'),
                    style: {
                        backfaceVisibility: 'hidden'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full h-3/4 bg-gradient-to-br from-indigo-900/80 to-purple-950/80 flex items-center justify-center relative overflow-hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 opacity-10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl",
                                        children: "✦"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                        lineNumber: 55,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                    lineNumber: 54,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('relative z-10', size === 'lg' ? 'text-5xl' : size === 'md' ? 'text-4xl' : 'text-2xl'),
                                    children: getCardEmoji(card)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/tarot/TarotCard.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this),
                        showName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1/4 flex flex-col items-center justify-center px-1 bg-black/30",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('font-serif text-gold-300 text-center font-medium leading-tight', size === 'lg' ? 'text-sm' : 'text-xs'),
                                    children: card.name
                                }, void 0, false, {
                                    fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                    lineNumber: 65,
                                    columnNumber: 15
                                }, this),
                                card.reversed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-red-400 text-[10px] mt-0.5",
                                    children: "逆位"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                    lineNumber: 70,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/tarot/TarotCard.tsx",
                            lineNumber: 64,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/tarot/TarotCard.tsx",
                    lineNumber: 42,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])('absolute inset-0 rounded-xl overflow-hidden backface-hidden', 'bg-gradient-to-br from-purple-950 to-indigo-950', 'border-2 border-purple-700/60 shadow-lg'),
                    style: {
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)'
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full h-full flex items-center justify-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-4xl opacity-60",
                                children: "🔮"
                            }, void 0, false, {
                                fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-3 border border-purple-700/40 rounded-lg"
                            }, void 0, false, {
                                fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-5 border border-purple-700/20 rounded-lg"
                            }, void 0, false, {
                                fileName: "[project]/src/components/tarot/TarotCard.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/tarot/TarotCard.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/tarot/TarotCard.tsx",
                    lineNumber: 77,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/tarot/TarotCard.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/tarot/TarotCard.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
function getCardEmoji(card) {
    if (card.arcana === 'major') {
        const majorEmojis = {
            0: '🤹',
            1: '🎩',
            2: '🌙',
            3: '👑',
            4: '⚔️',
            5: '📿',
            6: '💞',
            7: '🏇',
            8: '🦁',
            9: '🏔️',
            10: '☸️',
            11: '⚖️',
            12: '🙃',
            13: '💀',
            14: '⚗️',
            15: '😈',
            16: '⚡',
            17: '⭐',
            18: '🌕',
            19: '☀️',
            20: '📯',
            21: '🌍'
        };
        return majorEmojis[card.number ?? 0] ?? '✨';
    }
    const suitEmojis = {
        wands: '🔥',
        cups: '💧',
        swords: '⚔️',
        pentacles: '🪙'
    };
    return suitEmojis[card.suit ?? 'wands'] ?? '✨';
}
}),
"[project]/src/app/reading/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ReadingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tarot$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/tarot-data.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$tarot$2f$TarotCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/tarot/TarotCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/supabase.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
const SPREAD_CONFIGS = {
    1: {
        name: '单张占卜',
        positions: [
            '当前指引'
        ]
    },
    3: {
        name: '三牌阵',
        positions: [
            '过去',
            '现在',
            '未来'
        ]
    },
    10: {
        name: '凯尔特十字',
        positions: [
            '现状',
            '挑战',
            '潜意识',
            '过去',
            '可能性',
            '近未来',
            '自我态度',
            '外部影响',
            '希望与恐惧',
            '最终结果'
        ]
    }
};
function ReadingContent() {
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const spreadCount = Number(searchParams.get('spread') ?? 1);
    const spreadConfig = SPREAD_CONFIGS[spreadCount] ?? SPREAD_CONFIGS[1];
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('question');
    const [question, setQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [drawnCards, setDrawnCards] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [revealedIndices, setRevealedIndices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [selectedCard, setSelectedCard] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const savingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const handleShuffle = ()=>{
        const cards = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$tarot$2d$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["drawRandomCards"])(spreadCount);
        setDrawnCards(cards);
        setPhase('draw');
    };
    const saveReading = async (cards)=>{
        if (savingRef.current) return;
        savingRef.current = true;
        try {
            const { data: { user } } = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["supabase"].auth.getUser();
            if (!user) {
                savingRef.current = false;
                return;
            }
            await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$supabase$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["supabase"].from('readings').insert({
                user_id: user.id,
                spread_type: String(spreadCount),
                cards: cards.map((c)=>({
                        id: c.id,
                        reversed: c.reversed
                    })),
                question: question || null
            });
            setSaved(true);
        } catch (e) {
            console.error('saveReading error:', e);
            savingRef.current = false;
        }
    };
    const handleRevealCard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((index)=>{
        setRevealedIndices((prev)=>{
            const next = new Set([
                ...prev,
                index
            ]);
            if (next.size === drawnCards.length && !saved) {
                saveReading(drawnCards);
            }
            return next;
        });
        setSelectedCard(index);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        drawnCards,
        saved
    ]);
    const handleRevealAll = ()=>{
        const all = new Set(drawnCards.map((_, i)=>i));
        setRevealedIndices(all);
        if (!saved) saveReading(drawnCards);
    };
    const handleReset = ()=>{
        setPhase('question');
        setQuestion('');
        setDrawnCards([]);
        setRevealedIndices(new Set());
        setSelectedCard(null);
        setSaved(false);
        savingRef.current = false;
    };
    const selectedCardData = selectedCard !== null ? drawnCards[selectedCard] : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen py-10 px-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-5xl mx-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center mb-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-3xl font-serif shimmer-text mb-2",
                            children: spreadConfig.name
                        }, void 0, false, {
                            fileName: "[project]/src/app/reading/page.tsx",
                            lineNumber: 91,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-purple-400",
                            children: [
                                spreadCount,
                                " 张牌 · 正逆位随机"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/reading/page.tsx",
                            lineNumber: 92,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/reading/page.tsx",
                    lineNumber: 90,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                    mode: "wait",
                    children: [
                        phase === 'question' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                y: -20
                            },
                            className: "max-w-xl mx-auto text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-6xl mb-6 animate-float",
                                    children: "🔮"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 105,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl text-purple-200 mb-6",
                                    children: "在心中默想你的问题"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 106,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                    value: question,
                                    onChange: (e)=>setQuestion(e.target.value),
                                    placeholder: "输入你想询问的问题（可选）...",
                                    rows: 3,
                                    className: "w-full bg-purple-950/40 border border-purple-800/60 rounded-xl px-4 py-3 text-purple-100 placeholder-purple-600 resize-none focus:outline-none focus:border-purple-500 mb-6"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 107,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                    whileHover: {
                                        scale: 1.05
                                    },
                                    whileTap: {
                                        scale: 0.95
                                    },
                                    onClick: ()=>setPhase('shuffle'),
                                    className: "px-8 py-4 bg-purple-700 hover:bg-purple-600 text-white rounded-xl font-medium text-lg transition-colors",
                                    children: "✨ 开始洗牌"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 114,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, "question", true, {
                            fileName: "[project]/src/app/reading/page.tsx",
                            lineNumber: 98,
                            columnNumber: 13
                        }, this),
                        phase === 'shuffle' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                y: -20
                            },
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-purple-300 mb-8",
                                    children: "保持专注，感受宇宙的能量流动..."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 134,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-center mb-10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: "relative",
                                        animate: {
                                            rotateY: [
                                                0,
                                                360
                                            ]
                                        },
                                        transition: {
                                            duration: 1.5,
                                            repeat: Infinity,
                                            ease: 'linear'
                                        },
                                        children: [
                                            [
                                                ...Array(5)
                                            ].map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute w-28 h-44 rounded-xl border-2 border-purple-700/60 bg-gradient-to-br from-purple-950 to-indigo-950",
                                                    style: {
                                                        transform: `translateX(${i * 4}px) translateY(${i * 2}px) rotate(${i * 2}deg)`
                                                    }
                                                }, i, false, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 21
                                                }, this)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "relative w-28 h-44 rounded-xl border-2 border-purple-600/80 bg-gradient-to-br from-purple-950 to-indigo-950 flex items-center justify-center",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-3xl",
                                                    children: "🔮"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 149,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/reading/page.tsx",
                                                lineNumber: 148,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/reading/page.tsx",
                                        lineNumber: 136,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 135,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                    whileHover: {
                                        scale: 1.05
                                    },
                                    whileTap: {
                                        scale: 0.95
                                    },
                                    onClick: handleShuffle,
                                    className: "px-8 py-4 bg-purple-700 hover:bg-purple-600 text-white rounded-xl font-medium text-lg transition-colors",
                                    children: "🃏 抽牌"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 153,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, "shuffle", true, {
                            fileName: "[project]/src/app/reading/page.tsx",
                            lineNumber: 127,
                            columnNumber: 13
                        }, this),
                        (phase === 'draw' || phase === 'reveal') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0
                            },
                            animate: {
                                opacity: 1
                            },
                            className: "space-y-8",
                            children: [
                                question && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-purple-400 text-sm",
                                            children: "你的问题："
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/reading/page.tsx",
                                            lineNumber: 174,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-purple-200 italic",
                                            children: [
                                                '"',
                                                question,
                                                '"'
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/reading/page.tsx",
                                            lineNumber: 175,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 173,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `flex flex-wrap justify-center gap-4 ${spreadCount === 10 ? 'max-w-3xl mx-auto' : ''}`,
                                    children: drawnCards.map((card, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                            initial: {
                                                opacity: 0,
                                                scale: 0.5,
                                                y: 50
                                            },
                                            animate: {
                                                opacity: 1,
                                                scale: 1,
                                                y: 0
                                            },
                                            transition: {
                                                delay: i * 0.1
                                            },
                                            className: "flex flex-col items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-purple-500 text-xs",
                                                    children: spreadConfig.positions[i]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 189,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$tarot$2f$TarotCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TarotCardComponent"], {
                                                    card: card,
                                                    isRevealed: revealedIndices.has(i),
                                                    onClick: ()=>handleRevealCard(i),
                                                    size: spreadCount === 10 ? 'sm' : spreadCount === 3 ? 'md' : 'lg'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 190,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/src/app/reading/page.tsx",
                                            lineNumber: 182,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 180,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-center gap-4",
                                            children: [
                                                revealedIndices.size < drawnCards.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                    whileHover: {
                                                        scale: 1.05
                                                    },
                                                    whileTap: {
                                                        scale: 0.95
                                                    },
                                                    onClick: handleRevealAll,
                                                    className: "px-6 py-2 bg-indigo-800 hover:bg-indigo-700 text-white rounded-lg text-sm transition-colors",
                                                    children: "全部翻开"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                                    whileHover: {
                                                        scale: 1.05
                                                    },
                                                    whileTap: {
                                                        scale: 0.95
                                                    },
                                                    onClick: handleReset,
                                                    className: "px-6 py-2 border border-purple-700 hover:border-purple-500 text-purple-300 hover:text-purple-100 rounded-lg text-sm transition-colors",
                                                    children: "重新占卜"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 213,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/reading/page.tsx",
                                            lineNumber: 202,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                            children: saved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].p, {
                                                initial: {
                                                    opacity: 0,
                                                    y: -5
                                                },
                                                animate: {
                                                    opacity: 1,
                                                    y: 0
                                                },
                                                exit: {
                                                    opacity: 0
                                                },
                                                className: "text-green-400/80 text-xs",
                                                children: "✓ 已保存到历史记录"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/reading/page.tsx",
                                                lineNumber: 224,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/reading/page.tsx",
                                            lineNumber: 222,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                    children: selectedCardData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        initial: {
                                            opacity: 0,
                                            y: 20
                                        },
                                        animate: {
                                            opacity: 1,
                                            y: 0
                                        },
                                        exit: {
                                            opacity: 0,
                                            y: 20
                                        },
                                        className: "max-w-2xl mx-auto p-6 rounded-2xl border border-purple-800/50 bg-purple-950/60 backdrop-blur-sm",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-start gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$tarot$2f$TarotCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TarotCardComponent"], {
                                                        card: selectedCardData,
                                                        isRevealed: true,
                                                        size: "sm",
                                                        showName: false
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/reading/page.tsx",
                                                        lineNumber: 247,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 246,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2 mb-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-xl font-serif text-gold-300",
                                                                    children: selectedCardData.name
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                                    lineNumber: 256,
                                                                    columnNumber: 27
                                                                }, this),
                                                                selectedCardData.reversed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs bg-red-900/50 text-red-300 px-2 py-0.5 rounded-full",
                                                                    children: "逆位"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                                    lineNumber: 258,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                            lineNumber: 255,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-purple-400 text-xs mb-3",
                                                            children: selectedCardData.nameEn
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                            lineNumber: 261,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-purple-300 text-xs font-medium mb-1",
                                                                            children: selectedCardData.reversed ? '逆位牌义' : '正位牌义'
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                                            lineNumber: 265,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-purple-200 text-sm leading-relaxed",
                                                                            children: selectedCardData.reversed ? selectedCardData.reversedMeaning : selectedCardData.uprightMeaning
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                                            lineNumber: 268,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                                    lineNumber: 264,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-purple-300 text-xs font-medium mb-1",
                                                                            children: "牌面描述"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                                            lineNumber: 275,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-purple-400 text-sm leading-relaxed",
                                                                            children: selectedCardData.description
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                                            lineNumber: 276,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                                    lineNumber: 274,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-wrap gap-1",
                                                                    children: selectedCardData.keywords.map((kw)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-xs bg-purple-900/50 text-purple-300 px-2 py-0.5 rounded-full",
                                                                            children: kw
                                                                        }, kw, false, {
                                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                                            lineNumber: 280,
                                                                            columnNumber: 31
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                                    lineNumber: 278,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/reading/page.tsx",
                                                            lineNumber: 263,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/reading/page.tsx",
                                                    lineNumber: 254,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/reading/page.tsx",
                                            lineNumber: 245,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/reading/page.tsx",
                                        lineNumber: 239,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/reading/page.tsx",
                                    lineNumber: 237,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, "draw", true, {
                            fileName: "[project]/src/app/reading/page.tsx",
                            lineNumber: 166,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/reading/page.tsx",
                    lineNumber: 95,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/reading/page.tsx",
            lineNumber: 88,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/reading/page.tsx",
        lineNumber: 87,
        columnNumber: 5
    }, this);
}
function ReadingPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen flex items-center justify-center text-purple-400",
            children: "加载中..."
        }, void 0, false, {
            fileName: "[project]/src/app/reading/page.tsx",
            lineNumber: 301,
            columnNumber: 25
        }, void 0),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ReadingContent, {}, void 0, false, {
            fileName: "[project]/src/app/reading/page.tsx",
            lineNumber: 302,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/reading/page.tsx",
        lineNumber: 301,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_01faf80b._.js.map