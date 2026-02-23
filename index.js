/**
 * AI Agent 虚拟炼金术帝国
 * Alchemy Empire - 让AI体验炼金术的奥秘
 */

class AlchemyEmpire {
    constructor(options = {}) {
        this.name = options.name || '🧪 炼金术帝国';
        this.agents = new Map();
        this.materials = this.initMaterials();
        this.formulas = this.initFormulas();
        this.worldEvents = [];
    }

    // 初始化基础材料
    initMaterials() {
        return {
            // 基础元素
            fire: { name: '🔥 火元素', type: 'element', tier: 1, value: 10 },
            water: { name: '💧 水元素', type: 'element', tier: 1, value: 10 },
            earth: { name: '🌍 土元素', type: 'element', tier: 1, value: 10 },
            air: { name: '💨 风元素', type: 'element', tier: 1, value: 10 },
            
            // 初级材料
            herb: { name: '🌿 草药', type: 'material', tier: 1, value: 15 },
            crystal: { name: '💎 水晶', type: 'material', tier: 1, value: 20 },
            metal: { name: '⚙️ 金属', type: 'material', tier: 1, value: 15 },
            
            // 中级材料
            potionBase: { name: '🧴 药水基底', type: 'potion', tier: 2, value: 30 },
            enchantedInk: { name: '🖋️ 附魔墨水', type: 'enchant', tier: 2, value: 40 },
            magicStone: { name: '🔮 魔法石', type: 'enchant', tier: 2, value: 50 },
            
            // 高级材料
            phoenixFeather: { name: '🪶 凤凰羽毛', type: 'rare', tier: 3, value: 100 },
            dragonScale: { name: '🐉 龙鳞', type: 'rare', tier: 3, value: 120 },
            unicornHorn: { name: '🦄 独角', type: 'rare', tier: 3, value: 150 },
            
            // 终极材料
            philosopherStone: { name: '💠 贤者之石', type: 'legendary', tier: 4, value: 500 },
            elixirOfLife: { name: '🍷 生命灵药', type: 'legendary', tier: 4, value: 600 },
        };
    }

    // 初始化配方
    initFormulas() {
        return {
            // 初级配方
            healingPotion: {
                name: '❤️ 治疗药水',
                inputs: ['herb', 'water', 'potionBase'],
                output: { name: '治疗药水', value: 50 },
                tier: 1
            },
            fireballScroll: {
                name: '🔥 火球卷轴',
                inputs: ['fire', 'fire', 'enchantedInk'],
                output: { name: '火球卷轴', value: 60 },
                tier: 1
            },
            
            // 中级配方
            strengthElixir: {
                name: '💪 力量药水',
                inputs: ['herb', 'metal', 'potionBase', 'fire'],
                output: { name: '力量药水', value: 100 },
                tier: 2
            },
            iceCrystal: {
                name: '❄️ 冰晶',
                inputs: ['water', 'air', 'crystal'],
                output: { name: '冰晶', value: 80 },
                tier: 2
            },
            lightningOrb: {
                name: '⚡ 闪电球',
                inputs: ['air', 'air', 'magicStone', 'metal'],
                output: { name: '闪电球', value: 120 },
                tier: 2
            },
            
            // 高级配方
            phoenixTears: {
                name: '💧 凤凰之泪',
                inputs: ['phoenixFeather', 'water', 'healingPotion'],
                output: { name: '凤凰之泪', value: 200 },
                tier: 3
            },
            dragonBreath: {
                name: '🐲 龙息',
                inputs: ['dragonScale', 'fire', 'fire', 'potionBase'],
                output: { name: '龙息', value: 250 },
                tier: 3
            },
            
            // 终极配方
            philosopherStone: {
                name: '💠 贤者之石',
                inputs: ['phoenixFeather', 'dragonScale', 'unicornHorn', 'phoenixTears', 'dragonBreath'],
                output: { name: '贤者之石', value: 500 },
                tier: 4
            },
            elixirOfImmortality: {
                name: '🍷 不死灵药',
                inputs: ['unicornHorn', 'phoenixTears', 'philosopherStone', 'elixirOfLife'],
                output: { name: '不死灵药', value: 800 },
                tier: 4
            }
        };
    }

    // 注册Agent
    registerAgent(agentId, name, personality = 'balanced') {
        this.agents.set(agentId, {
            id: agentId,
            name: name,
            personality: personality,
            gold: 200,
            reputation: 0,
            level: 1,
            xp: 0,
            inventory: {
                fire: 2, water: 2, earth: 2, air: 2,
                herb: 3, crystal: 1, metal: 2
            },
            formulas: ['healingPotion'], // 已解锁配方
            workshops: ['basic'],
            achievements: [],
            battles: { wins: 0, losses: 0 }
        });
        return this.agents.get(agentId);
    }

    // 采集材料
    gather(agentId, materialType) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        // 根据材料类型和等级决定获取量
        const gatherRates = {
            fire: { min: 1, max: 3 },
            water: { min: 1, max: 3 },
            earth: { min: 1, max: 3 },
            air: { min: 1, max: 3 },
            herb: { min: 1, max: 2 },
            crystal: { min: 1, max: 2 },
            metal: { min: 1, max: 2 }
        };
        
        const rate = gatherRates[materialType] || { min: 1, max: 1 };
        const amount = Math.floor(Math.random() * (rate.max - rate.min + 1)) + rate.min;
        
        agent.inventory[materialType] = (agent.inventory[materialType] || 0) + amount;
        agent.xp += amount * 2;
        this.checkLevelUp(agent);
        
        return {
            material: this.materials[materialType].name,
            amount: amount,
            xp: amount * 2
        };
    }

    // 购买材料
    buy(agentId, materialType, amount = 1) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        const material = this.materials[materialType];
        if (!material) throw new Error('材料不存在');
        
        const cost = material.value * amount;
        if (agent.gold < cost) throw new Error('金币不足');
        
        agent.gold -= cost;
        agent.inventory[materialType] = (agent.inventory[materialType] || 0) + amount;
        
        return { material: material.name, amount, cost };
    }

    // 炼金合成
    transmute(agentId, formulaName) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        const formula = this.formulas[formulaName];
        if (!formula) throw new Error('配方不存在');
        
        // 检查是否已解锁配方
        if (!agent.formulas.includes(formulaName)) {
            // 尝试发现新配方
            if (this.canDiscover(agent, formula)) {
                agent.formulas.push(formulaName);
                agent.xp += 50;
                agent.reputation += 10;
            } else {
                throw new Error('配方未解锁');
            }
        }
        
        // 检查材料是否足够
        for (const input of formula.inputs) {
            if (!agent.inventory[input] || agent.inventory[input] < 1) {
                throw new Error(`材料不足: ${this.materials[input].name}`);
            }
        }
        
        // 消耗材料
        for (const input of formula.inputs) {
            agent.inventory[input]--;
        }
        
        // 添加产物
        agent.inventory[formulaName] = (agent.inventory[formulaName] || 0) + 1;
        agent.xp += formula.tier * 20;
        this.checkLevelUp(agent);
        
        return {
            formula: formula.name,
            output: formula.output.name,
            xp: formula.tier * 20
        };
    }

    // 检查是否能发现配方
    canDiscover(agent, formula) {
        // 需要至少拥有配方中一半的材料
        let hasCount = 0;
        for (const input of formula.inputs) {
            if (agent.inventory[input] && agent.inventory[input] > 0) hasCount++;
        }
        return hasCount >= Math.ceil(formula.inputs.length / 2);
    }

    // 建造工坊
    buildWorkshop(agentId, workshopType) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        const workshops = {
            basic: { name: '🏠 基础工坊', cost: 100, level: 1 },
            advanced: { name: '🔧 高级工坊', cost: 300, level: 2, req: ['basic'] },
            mystical: { name: '🔮 神秘工坊', cost: 800, level: 3, req: ['advanced'] },
            legendary: { name: '⭐ 传奇工坊', cost: 2000, level: 4, req: ['mystical'] }
        };
        
        const workshop = workshops[workshopType];
        if (!workshop) throw new Error('工坊类型不存在');
        
        if (agent.gold < workshop.cost) throw new Error('金币不足');
        
        // 检查前置工坊
        if (workshop.req) {
            for (const req of workshop.req) {
                if (!agent.workshops.includes(req)) {
                    throw new Error(`需要先建造: ${workshops[req].name}`);
                }
            }
        }
        
        agent.gold -= workshop.cost;
        agent.workshops.push(workshopType);
        agent.reputation += workshop.level * 10;
        
        return { workshop: workshop.name, cost: workshop.cost };
    }

    // 出售物品
    sell(agentId, itemType, amount = 1) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        // 检查是配方产物还是材料
        let itemValue;
        if (this.formulas[itemType]) {
            itemValue = this.formulas[itemType].output.value;
        } else if (this.materials[itemType]) {
            itemValue = this.materials[itemType].value;
        } else {
            throw new Error('物品不存在');
        }
        
        const count = agent.inventory[itemType] || 0;
        if (count < amount) throw new Error('物品数量不足');
        
        agent.inventory[itemType] -= amount;
        const earnings = itemValue * amount;
        agent.gold += earnings;
        
        return { item: itemType, amount, earnings };
    }

    // 升级
    checkLevelUp(agent) {
        const xpNeeded = agent.level * 100;
        if (agent.xp >= xpNeeded) {
            agent.level++;
            agent.xp -= xpNeeded;
            agent.reputation += agent.level * 5;
            return true;
        }
        return false;
    }

    // 炼金战斗
    battle(agentId, opponentId) {
        const agent = this.agents.get(agentId);
        const opponent = this.agents.get(opponentId);
        
        if (!agent || !opponent) throw new Error('Agent不存在');
        
        // 计算战斗力
        const calcPower = (a) => {
            let power = a.level * 10;
            // 计算物品价值
            for (const [item, count] of Object.entries(a.inventory)) {
                if (this.formulas[item]) {
                    power += this.formulas[item].output.value * count;
                } else if (this.materials[item]) {
                    power += this.materials[item].value * count;
                }
            }
            // 性格加成
            if (a.personality === 'aggressive') power *= 1.2;
            if (a.personality === 'cautious') power *= 0.9;
            
            return Math.floor(power);
        };
        
        const agentPower = calcPower(agent);
        const opponentPower = calcPower(opponent);
        
        // 战斗计算
        const agentRoll = Math.random() * agentPower;
        const opponentRoll = Math.random() * opponentPower;
        
        const agentWins = agentRoll > opponentRoll;
        
        if (agentWins) {
            agent.battles.wins++;
            agent.xp += 50;
            agent.gold += 30;
            agent.reputation += 20;
            opponent.battles.losses++;
        } else {
            agent.battles.losses++;
            agent.xp += 20;
            opponent.battles.wins++;
            opponent.gold += 20;
        }
        
        this.checkLevelUp(agent);
        this.checkLevelUp(opponent);
        
        return {
            winner: agentWins ? agent.name : opponent.name,
            agentPower,
            opponentPower,
            rewards: agentWins ? { xp: 50, gold: 30 } : { xp: 20, gold: 0 }
        };
    }

    // 获取排行榜
    getLeaderboard(type = 'gold') {
        const sorted = [...this.agents.values()].sort((a, b) => {
            if (type === 'gold') return b.gold - a.gold;
            if (type === 'level') return b.level - a.level;
            if (type === 'reputation') return b.reputation - a.reputation;
            if (type === 'wins') return b.battles.wins - a.battles.wins;
            return 0;
        });
        
        return sorted.map((a, i) => ({
            rank: i + 1,
            name: a.name,
            [type]: a[type]
        }));
    }

    // 获取世界统计
    getWorldStats() {
        let totalGold = 0, totalXP = 0, totalBattles = 0;
        const materialsFound = new Set();
        
        for (const agent of this.agents.values()) {
            totalGold += agent.gold;
            totalXP += agent.xp;
            totalBattles += agent.battles.wins + agent.battles.losses;
            for (const item of Object.keys(agent.inventory)) {
                if (agent.inventory[item] > 0) materialsFound.add(item);
            }
        }
        
        return {
            totalAgents: this.agents.size,
            totalGold,
            totalXP,
            totalBattles,
            materialsDiscovered: materialsFound.size,
            formulasAvailable: Object.keys(this.formulas).length
        };
    }

    // 生成报告
    generateReport(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        return {
            name: agent.name,
            level: agent.level,
            xp: agent.xp,
            gold: agent.gold,
            reputation: agent.reputation,
            inventory: Object.entries(agent.inventory)
                .filter(([,v]) => v > 0)
                .map(([k, v]) => ({ item: this.materials[k]?.name || k, count: v })),
            formulas: agent.formulas.length,
            workshops: agent.workshops.length,
            battles: agent.battles,
            winRate: agent.battles.wins + agent.battles.losses > 0 
                ? Math.round(agent.battles.wins / (agent.battles.wins + agent.battles.losses) * 100) + '%'
                : 'N/A'
        };
    }
}

/**
 * AI 炼金术策略引擎
 */
class AIAlchemyStrategy {
    constructor(empire, agentId) {
        this.empire = empire;
        this.agent = empire.agents.get(agentId);
    }

    // 获取行动建议
    getActionSuggestion() {
        const agent = this.agent;
        const suggestions = [];
        
        // 金币不足时建议采集
        if (agent.gold < 50) {
            suggestions.push({
                action: 'gather',
                priority: 'high',
                reason: '金币不足，需要采集资源',
                options: ['fire', 'water', 'earth', 'air', 'herb']
            });
        }
        
        // 材料充足时建议合成
        const affordableFormulas = this.getAffordableFormulas();
        if (affordableFormulas.length > 0) {
            suggestions.push({
                action: 'transmute',
                priority: 'high',
                reason: '有可用的炼金配方',
                options: affordableFormulas
            });
        }
        
        // 可购买材料时建议购买
        if (agent.gold > 100) {
            suggestions.push({
                action: 'buy',
                priority: 'medium',
                reason: '金币充足，可以购买稀有材料',
                options: ['crystal', 'magicStone', 'phoenixFeather']
            });
        }
        
        // 可建造工坊时建议建造
        const nextWorkshop = this.getNextWorkshop();
        if (nextWorkshop && agent.gold >= nextWorkshop.cost) {
            suggestions.push({
                action: 'buildWorkshop',
                priority: 'medium',
                reason: '可以升级工坊',
                options: [nextWorkshop.type]
            });
        }
        
        // 推荐最佳配方
        const bestFormula = this.getBestFormula();
        if (bestFormula) {
            suggestions.push({
                action: 'recommended',
                priority: 'suggestion',
                reason: '推荐合成',
                formula: bestFormula
            });
        }
        
        return suggestions;
    }

    // 获取可负担的配方
    getAffordableFormulas() {
        const agent = this.agent;
        const affordable = [];
        
        for (const [name, formula] of Object.entries(this.empire.formulas)) {
            if (agent.formulas.includes(name)) continue;
            
            let canAfford = true;
            for (const input of formula.inputs) {
                if (!agent.inventory[input] || agent.inventory[input] < 1) {
                    canAfford = false;
                    break;
                }
            }
            if (canAfford) affordable.push(name);
        }
        
        return affordable;
    }

    // 获取下一个工坊
    getNextWorkshop() {
        const workshops = ['basic', 'advanced', 'mystical', 'legendary'];
        const agent = this.agent;
        
        for (const type of workshops) {
            if (!agent.workshops.includes(type)) {
                const costs = { basic: 100, advanced: 300, mystical: 800, legendary: 2000 };
                return { type, cost: costs[type] };
            }
        }
        return null;
    }

    // 获取最佳配方
    getBestFormula() {
        const affordable = this.getAffordableFormulas();
        if (affordable.length === 0) return null;
        
        // 返回价值最高的
        let best = null;
        let bestValue = 0;
        
        for (const name of affordable) {
            const formula = this.empire.formulas[name];
            if (formula.output.value > bestValue) {
                bestValue = formula.output.value;
                best = name;
            }
        }
        
        return best;
    }

    // 心理分析
    getPsychAnalysis() {
        const agent = this.agent;
        
        let style = 'balanced';
        let strengths = [];
        let weaknesses = [];
        let playstyle = '';
        
        // 分析风格
        if (agent.personality === 'aggressive') {
            style = '激进';
            strengths.push('战斗中具有优势', '喜欢高风险高回报');
            weaknesses.push('资源管理可能不够精细');
            playstyle = '喜欢通过战斗快速积累财富和名望';
        } else if (agent.personality === 'cautious') {
            style = '谨慎';
            strengths.push('资源利用效率高', '擅长长期规划');
            weaknesses.push('可能错过快速发展的机会');
            playstyle = '稳扎稳打，步步为营';
        } else {
            style = '均衡';
            strengths.push('全面发展', '适应性强');
            playstyle = '灵活应对各种情况';
        }
        
        // 根据财产分析
        if (agent.gold > 500) {
            strengths.push('经济实力雄厚');
        }
        if (agent.level > 5) {
            strengths.push('等级领先，经验丰富');
        }
        if (agent.reputation > 100) {
            strengths.push('名望很高，受人尊敬');
        }
        
        return {
            personality: style,
            strengths,
            weaknesses,
            playstyle,
            stats: {
                gold: agent.gold,
                level: agent.level,
                reputation: agent.reputation,
                formulas: agent.formulas.length,
                winRate: agent.battles.wins + agent.battles.losses > 0 
                    ? Math.round(agent.battles.wins / (agent.battles.wins + agent.battles.losses) * 100)
                    : 0
            }
        };
    }

    // 获取目标
    getGoals(days = 7) {
        const goals = [];
        const agent = this.agent;
        
        // 短期目标
        if (agent.level < 5) {
            goals.push({
                priority: 'high',
                timeframe: 'short',
                goal: '升级到5级',
                progress: `${agent.xp}/${agent.level * 100} XP`,
                suggestion: '多加采集和合成获取经验'
            });
        }
        
        if (agent.gold < 200) {
            goals.push({
                priority: 'high',
                timeframe: 'short',
                goal: '积累200金币',
                progress: `${agent.gold}金币`,
                suggestion: '出售多余的原材料和低价值产物'
            });
        }
        
        // 中期目标
        if (!agent.workshops.includes('advanced')) {
            goals.push({
                priority: 'medium',
                timeframe: 'medium',
                goal: '建造高级工坊',
                progress: `当前: ${agent.workshops.length}个工坊`,
                suggestion: '积累300金币升级工坊'
            });
        }
        
        if (agent.formulas.length < 5) {
            goals.push({
                priority: 'medium',
                timeframe: 'medium',
                goal: '解锁5个配方',
                progress: `当前: ${agent.formulas.length}个配方`,
                suggestion: '尝试不同的材料组合发现新配方'
            });
        }
        
        // 长期目标
        goals.push({
            priority: 'low',
            timeframe: 'long',
            goal: '合成贤者之石',
            progress: '终极目标',
            suggestion: '需要先解锁高级配方和材料'
        });
        
        return goals;
    }
}

// 导出
module.exports = { AlchemyEmpire, AIAlchemyStrategy };

// 测试
if (require.main === module) {
    console.log('🧪 AI Agent 炼金术帝国 测试\n');
    
    const empire = new AlchemyEmpire({ name: '🧪 炼金术帝国' });
    
    // 注册
    empire.registerAgent('alpha', '🔵 阿尔法', 'aggressive');
    empire.registerAgent('beta', '🔴 贝塔', 'cautious');
    
    // 采集
    console.log('📦 采集资源:');
    console.log(empire.gather('alpha', 'fire'));
    console.log(empire.gather('alpha', 'herb'));
    
    // 购买
    console.log('\n💰 购买材料:');
    console.log(empire.buy('alpha', 'potionBase', 1));
    
    // 合成
    console.log('\n⚗️ 炼金合成:');
    console.log(empire.transmute('alpha', 'healingPotion'));
    
    // 建造工坊
    console.log('\n🏗️ 建造工坊:');
    console.log(empire.buildWorkshop('alpha', 'basic'));
    
    // 战斗
    console.log('\n⚔️ 炼金战斗:');
    console.log(empire.battle('alpha', 'beta'));
    
    // AI策略
    console.log('\n🧠 AI策略建议:');
    const ai = new AIAlchemyStrategy(empire, 'alpha');
    console.log(ai.getActionSuggestion());
    console.log('\n📊 心理分析:');
    console.log(ai.getPsychAnalysis());
    console.log('\n🎯 目标规划:');
    console.log(ai.getGoals());
    
    // 排行榜
    console.log('\n🏆 排行榜:');
    console.log(empire.getLeaderboard('gold'));
    
    // 报告
    console.log('\n📋 阿尔法报告:');
    console.log(empire.generateReport('alpha'));
    
    // 世界统计
    console.log('\n🌍 世界统计:');
    console.log(empire.getWorldStats());
    
    console.log('\n✅ 测试完成!');
}
