/**
 * Scoring Logic for Life Scenario Finance Test
 * Following Clean Code Rules: SRP, Descriptive Naming, Early Returns
 */

const PERSONALITY_TYPES = {
    GUARDIAN: {
        name: '保守守護者',
        riskLevel: 1,
        description: '極度重視本金安全，寧願進度緩慢也不願承受虧損。',
        allocation: { lowRisk: 80, moderateRisk: 15, highRisk: 5 }
    },
    STEERSMAN: {
        name: '平穩操舵手',
        riskLevel: 2,
        description: '追求穩定的小幅成長，能接受微小的波動。',
        allocation: { lowRisk: 60, moderateRisk: 30, highRisk: 10 }
    },
    BALANCED: {
        name: '積極平衡者',
        riskLevel: 3,
        description: '在風險與回報之間尋求黃金對稱點。',
        allocation: { lowRisk: 40, moderateRisk: 40, highRisk: 20 }
    },
    HUNTER: {
        name: '成長獵人',
        riskLevel: 4,
        description: '渴望高成長，願意以中度開發的波動換取回報。',
        allocation: { lowRisk: 20, moderateRisk: 40, highRisk: 40 }
    },
    EXPLORER: {
        name: '進取探險家',
        riskLevel: 5,
        description: '視挑戰為機會，追求極致回報，具備極強的抗壓性。',
        allocation: { lowRisk: 10, moderateRisk: 20, highRisk: 70 }
    }
};

const QUESTIONS = [
    {
        id: 1,
        text: "百貨公司週年慶快到了，你計畫購買的高單價護膚品剛好有買一送一，但預算可能爆表，你會？",
        options: [
            { text: "冷靜退出，堅持原定預算", score: 1 },
            { text: "買一份就好，不湊買一送一", score: 2 },
            { text: "跟朋友湊單，既省錢又買到", score: 3 },
            { text: "直接買兩組，剩下預算以後再省", score: 5 }
        ]
    },
    {
        id: 2,
        text: "計畫已久的日本五天快閃之旅，因為天氣原因班機停飛且不退費，你的第一反應是？",
        options: [
            { text: "算了，當作省下一筆旅費", score: 1 },
            { text: "嘗試要求保險理賠，賠多少算多少", score: 2 },
            { text: "立即訂隔天別家航空的票，不想破壞興致", score: 4 },
            { text: "直接轉去別的國家，把預算翻倍玩回來", score: 5 }
        ]
    },
    // ... more questions will be added in implementation
    {
        id: 3,
        text: "朋友想開一家手搖飲店，邀請你入股，你最看重的是？",
        options: [
            { text: "合約中是否有保本條款", score: 1 },
            { text: "朋友的經營經驗是否豐富", score: 2 },
            { text: "地段是否熱門，回本速度快嗎", score: 4 },
            { text: "品牌是否有成為獨角獸的潛力", score: 5 }
        ]
    },
    {
        id: 4,
        text: "你在路上撿到一張面額 1000 元的超商禮券，你會？",
        options: [
            { text: "買這週需要的柴米油鹽", score: 1 },
            { text: "分次購買習慣喝的咖啡", score: 2 },
            { text: "嘗試買沒吃過的昂貴進口零食", score: 4 },
            { text: "買一張刮刮樂試試手氣", score: 5 }
        ]
    },
    {
        id: 5,
        text: "公司突然加薪了，這筆多出來的錢你會？",
        options: [
            { text: "存進定存，雷打不動", score: 1 },
            { text: "升級家裡的日常用品", score: 3 },
            { text: "拿去上一些自我增值的課程", score: 4 },
            { text: "存起來作為下次創業的基金", score: 5 }
        ]
    },
    {
        id: 6,
        text: "你買了一個昂貴的家電，但保固期剛過就壞了，你會？",
        options: [
            { text: "自認倒霉，下次換個便宜的牌子", score: 1 },
            { text: "花錢修好它，希望能再用幾年", score: 2 },
            { text: "試著聯絡客服爭取維修優惠", score: 3 },
            { text: "直接買最新款，反正也該換了", score: 5 }
        ]
    },
    {
        id: 7,
        text: "如果你可以選擇一種超能力，你會選？",
        options: [
            { text: "預知所有危險", score: 1 },
            { text: "每天跑得比人快一點點", score: 3 },
            { text: "能瞬間移動到任何地方", score: 4 },
            { text: "操控概率，贏下每一場遊戲", score: 5 }
        ]
    },
    {
        id: 8,
        text: "家裡的冰箱壞了，選購新冰箱時你最在乎？",
        options: [
            { text: "超長保固與耐用評價", score: 1 },
            { text: "一級節能省下的電費", score: 2 },
            { text: "智能聯網與保鮮技術", score: 4 },
            { text: "外觀設計是否符合社交美感", score: 5 }
        ]
    },
    {
        id: 9,
        text: "去餐廳吃飯，菜單上有一道「主廚驚喜餐券」，價格不菲且不知道菜色，你會？",
        options: [
            { text: "點平常愛吃的，保證好味", score: 1 },
            { text: "先看隔壁桌點了什麼再決定", score: 2 },
            { text: "人生就是要冒險，點下去！", score: 4 },
            { text: "不僅點它，還要搭配最貴的紅酒", score: 5 }
        ]
    },
    {
        id: 10,
        text: "如果你的鄰居邀請你合買一張高額彩券，你會？",
        options: [
            { text: "禮貌拒絕，我不信這個", score: 1 },
            { text: "只出一點點小錢，當作交朋友", score: 2 },
            { text: "出一半，夢想還是要有的", score: 4 },
            { text: "主動提議買兩張，加大中獎率", score: 5 }
        ]
    }
];

class QuizEngine {
    constructor() {
        this.answers = [];
    }

    submitAnswer(questionId, score) {
        this.answers.push({ questionId, score });
    }

    calculateResult() {
        if (this.answers.length === 0) return null;

        const totalScore = this.answers.reduce((acc, curr) => acc + curr.score, 0);
        const avgScore = totalScore / this.answers.length;

        // Early return if answers are highly contradictory (high variance)
        if (this.isHighlyContradictory()) {
            return { type: 'CONTRADICTORY', message: '您的選擇表現出高度矛盾，建議進行深度複測。' };
        }

        return this.mapScoreToPersonality(avgScore);
    }

    isHighlyContradictory() {
        if (this.answers.length < 3) return false;
        const scores = this.answers.map(a => a.score);
        const max = Math.max(...scores);
        const min = Math.min(...scores);
        // If user chose both "1" (extreme conservative) and "5" (extreme adventurous)
        return (max - min) >= 4;
    }

    mapScoreToPersonality(avg) {
        if (avg <= 1.5) return PERSONALITY_TYPES.GUARDIAN;
        if (avg <= 2.5) return PERSONALITY_TYPES.STEERSMAN;
        if (avg <= 3.5) return PERSONALITY_TYPES.BALANCED;
        if (avg <= 4.5) return PERSONALITY_TYPES.HUNTER;
        return PERSONALITY_TYPES.EXPLORER;
    }

    getAdjustedAllocation(baseType, adjustmentValue) {
        // adjustmentValue ranges from -10 to +10
        const adjusted = { ...baseType.allocation };
        adjusted.highRisk = Math.max(0, Math.min(100, adjusted.highRisk + adjustmentValue));
        adjusted.lowRisk = 100 - adjusted.highRisk - adjusted.moderateRisk;
        if (adjusted.lowRisk < 0) {
            adjusted.moderateRisk += adjusted.lowRisk;
            adjusted.lowRisk = 0;
        }
        return adjusted;
    }
}

export { QuizEngine, QUESTIONS, PERSONALITY_TYPES };
