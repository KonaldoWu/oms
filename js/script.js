var ROLES = {
    investment_manager: { name: '投资经理', label: '张明', dept: '创新金融业务总部', group: '专户投资组', investGroups: ['专户投资组','xn账户'] },
    trader: { name: '交易员', label: '李华', dept: '创新金融业务总部', group: '专户投资组', investGroups: ['专户投资组','xn账户'] },
    risk_control: { name: '部门风控', label: '刘伟', dept: '创新金融业务总部', group: '', investGroups: [] },
    department_leader: { name: '部门领导', label: '孙磊', dept: '创新金融业务总部', group: '', investGroups: [] },
    financial_staff: { name: '财务人员', label: '赵静', dept: '财务结算部', group: '', investGroups: [] },
    company_leader: { name: '公司领导', label: '陈总', dept: '总裁办公室', group: '', investGroups: [] },
    admin: { name: '平台管理员', label: '管理员', dept: '信息技术部', group: '', investGroups: [] },
    demo: { name: '演示账号', label: 'Demo', dept: '信息技术部', group: '', investGroups: [] }
};

var PERMISSIONS = {
    investment_manager: { viewHome:1, uploadPlan:1, submitPlan:1, createTrade:1, addProduct:0, editProduct:0, submitProduct:0, submitCounterparty:0, batchImportProduct:0, approvePlan:0, approveProduct:0, approveCounterparty:1, approveTradeRisk:0, approveTradeFinance:0, confirmVoucher:0, pushNC:0, viewReport:1, manageUser:0, dataScope:'investGroup' },
    trader: { viewHome:1, uploadPlan:0, submitPlan:0, createTrade:1, addProduct:0, editProduct:0, submitProduct:0, submitCounterparty:1, batchImportProduct:0, approvePlan:0, approveProduct:0, approveCounterparty:0, approveTradeRisk:0, approveTradeFinance:0, confirmVoucher:0, pushNC:0, viewReport:1, manageUser:0, dataScope:'investGroup' },
    risk_control: { viewHome:1, uploadPlan:0, submitPlan:0, createTrade:0, addProduct:1, editProduct:1, submitProduct:1, submitCounterparty:0, batchImportProduct:1, approvePlan:1, approveProduct:1, approveCounterparty:1, approveTradeRisk:0, approveTradeFinance:0, confirmVoucher:0, pushNC:0, viewReport:1, manageUser:0, dataScope:'department' },
    department_leader: { viewHome:1, uploadPlan:0, submitPlan:0, createTrade:0, addProduct:0, editProduct:0, submitProduct:0, submitCounterparty:0, batchImportProduct:0, approvePlan:1, approveProduct:0, approveCounterparty:1, approveTradeRisk:0, approveTradeFinance:0, confirmVoucher:0, pushNC:0, viewReport:1, manageUser:0, dataScope:'department' },
    financial_staff: { viewHome:1, uploadPlan:0, submitPlan:0, createTrade:0, addProduct:0, editProduct:0, submitProduct:0, submitCounterparty:0, batchImportProduct:0, approvePlan:0, approveProduct:0, approveCounterparty:0, approveTradeRisk:0, approveTradeFinance:0, confirmVoucher:0, pushNC:0, viewReport:1, manageUser:0, dataScope:'allFinance' },
    company_leader: { viewHome:1, uploadPlan:0, submitPlan:0, createTrade:0, addProduct:0, editProduct:0, submitProduct:0, submitCounterparty:0, batchImportProduct:0, approvePlan:0, approveProduct:0, approveCounterparty:0, approveTradeRisk:0, approveTradeFinance:0, confirmVoucher:0, pushNC:0, viewReport:1, manageUser:0, dataScope:'all' },
    admin: { viewHome:1, uploadPlan:0, submitPlan:0, createTrade:0, addProduct:0, editProduct:0, submitProduct:0, submitCounterparty:0, batchImportProduct:0, approvePlan:0, approveProduct:0, approveCounterparty:0, approveTradeRisk:0, approveTradeFinance:0, confirmVoucher:0, pushNC:0, viewReport:0, manageUser:1, dataScope:'all' },
    demo: { viewHome:1, uploadPlan:1, submitPlan:1, createTrade:1, addProduct:1, editProduct:1, submitProduct:1, submitCounterparty:1, batchImportProduct:1, approvePlan:1, approveProduct:1, approveCounterparty:1, approveTradeRisk:1, approveTradeFinance:1, confirmVoucher:1, pushNC:1, viewReport:1, manageUser:1, dataScope:'all' }
};

var MENU_CONFIG = [
    { href: 'product.html', icon: '📦', label: '产品管理', roles: ['investment_manager','trader','risk_control','department_leader','company_leader','admin','demo'] },
    { href: 'trade.html', icon: '💹', label: '投资管理', roles: ['investment_manager','trader','risk_control','department_leader','company_leader','admin','demo'], children: [
        { href: 'trade.html', label: '计划书管理' },
        { href: 'trade_list.html', label: '交易管理' },
        { href: 'repay.html', label: '还款管理' }
    ]},
    { href: 'counterparty.html', icon: '🤝', label: '对手方管理', roles: ['investment_manager','trader','risk_control','department_leader','company_leader','admin','demo'] },
    { href: 'approval.html', icon: '✅', label: '审批中心', roles: ['investment_manager','trader','risk_control','department_leader','financial_staff','company_leader','admin','demo'] },
    { href: 'finance.html', icon: '💰', label: '财务核算', roles: ['financial_staff','company_leader','admin','demo'], children: [
        { href: 'finance.html', label: '凭证管理' },
        { href: 'dividend.html', label: '兑息兑付' }
    ]},
    { href: 'flow.html', icon: '🔀', label: '流程图', roles: ['investment_manager','trader','risk_control','department_leader','financial_staff','company_leader','admin','demo'] },
    { href: 'user.html', icon: '👤', label: '权限管理', roles: ['admin','demo'] },
    { href: 'system.html', icon: '⚙', label: '系统管理', roles: ['admin','demo'] }
];

// ===== PRD（五）830问题优化-1：账套类型细化（树形结构：大类 → E列账户名称） =====
var ACCOUNT_TREE = {
    '结构化': ['XIR_创新金融部_中保登', 'XIR_创新金融部_非标'],
    '专户': ['XIR_创新金融部专户(固收类)', 'XIR_创新金融部FOF组合2', 'XIR_创新金融部FOF组合1'],
    '信托计划': ['XIR_创新金融部信托计划'],
    '碳金融': ['XIR_创新金融部碳金融']
};
// E列账户名称 → 账套大类（入池表单内部逻辑：产品类型/资产类型/专属字段联动仍按大类）
var ACCOUNT_CATEGORY_MAP = {
    'XIR_创新金融部_中保登': '结构化（保交所）',
    'XIR_创新金融部_非标': '结构化（保交所）',
    'XIR_创新金融部专户(固收类)': '专户（资管计划）',
    'XIR_创新金融部FOF组合2': '专户（资管计划）',
    'XIR_创新金融部FOF组合1': '专户（资管计划）',
    'XIR_创新金融部信托计划': '信托计划',
    'XIR_创新金融部碳金融': '碳金融'
};
// ===== PRD（五）830问题优化-2：投资组合ID映射（交易的投资组合字段无需用户填写，传输iBor时按产品账套自动转换） =====
var PORTFOLIO_ID_MAP = {
    'XIR_创新金融部_中保登': 'XIR_cxjrb_zbd_secu',
    'XIR_创新金融部_非标': 'XIR_cxjrb_fb_secu',
    'XIR_创新金融部专户(固收类)': 'XIR_cxjrb_gszh',
    'XIR_创新金融部FOF组合2': 'XIR_cxjrb_fof2',
    'XIR_创新金融部FOF组合1': 'XIR_cxjrb_fof1',
    'XIR_创新金融部信托计划': 'XIR_cxjrb_xtjh',
    'XIR_创新金融部碳金融': 'XIR_cxjrb_tjr'
};
function getAccountCategory(accountName) { return ACCOUNT_CATEGORY_MAP[accountName] || accountName; }
function getPortfolioId(accountName) { return PORTFOLIO_ID_MAP[accountName] || ''; }

function getCurrentRoleKey() {
    return sessionStorage.getItem('oms_role') || 'investment_manager';
}

function getCurrentRole() {
    return ROLES[getCurrentRoleKey()] || ROLES.investment_manager;
}

function getCurrentPerms() {
    return PERMISSIONS[getCurrentRoleKey()] || PERMISSIONS.investment_manager;
}

function hasPermission(permKey) {
    var perms = getCurrentPerms();
    return perms[permKey] === 1;
}

function isReadOnly() {
    var roleKey = getCurrentRoleKey();
    return roleKey === 'company_leader';
}

function canEdit() {
    return !isReadOnly();
}

function canApprove() {
    var roleKey = getCurrentRoleKey();
    return roleKey === 'risk_control' || roleKey === 'department_leader' || roleKey === 'financial_staff';
}

var PRODUCTS = [
    { id: 'P001', name: '演示-在投-专户', shortName: '演示-在投-专户', assetType: '专户资管产品', productType: '混合型', accountType: 'XIR_创新金融部专户(固收类)', hengtaiCode: 'XT20260301001', externalCode: '', dept: '创新金融业务总部', group: '专户投资组', expireDate: '', redeemable: true, status: '在投', nav: 1.0234, navDate: '2026-05-17', holdAmount: 15000000, planAmount: 20000000, usedAmount: 15000000, counterparty: '', tradeLimit: 0, accountMapping: '', poolUser: '刘伟', poolTime: '2026-03-01', description: '场景：在投+专户+计划已通过', tradeMarket: '场外市场', currency: 'CNY', establishDate: '2026-01-15', manager: '中信证券资产管理有限公司', remark: '', totalSubscribed: 25000000, totalRedeemed: 10000000, totalPrincipal: 0, totalInterest: 0 },
    { id: 'P002', name: '演示-在投-信托', shortName: '演示-在投-信托', assetType: '信托', productType: '固收类', accountType: 'XIR_创新金融部信托计划', hengtaiCode: 'XT20260420001', externalCode: '', dept: 'FICC固定收益业务总部', group: '理财投资组', expireDate: '2028-04-20', redeemable: true, status: '在投', nav: 1.0300, navDate: '2026-05-17', holdAmount: 6000000, cleanPrice: 100.25, planAmount: 8000000, usedAmount: 6000000, counterparty: 'CP007', tradeLimit: 0, accountMapping: '', poolUser: '刘伟', poolTime: '2026-04-20', description: '场景：在投+信托+计划已通过', tradeMarket: 'IB 银行间', currency: 'CNY', establishDate: '2026-04-20', startDate: '2026-04-20', faceValue: 100, totalScale: 50000000, financier: '盐城城投集团有限公司', manager: '华泰证券资产管理有限公司', guarantor: '江苏省信用再担保集团', remark: '', totalSubscribed: 8000000, totalRedeemed: 2000000, totalPrincipal: 0, totalInterest: 700000 },
    { id: 'P003', name: '演示-景明普惠金融2号资产支持计划优先A级', shortName: '演示-在投-ABS-A', parentId: 'MP001', assetType: 'ABS(中保登)', productType: '非标准资产支持证券', accountType: 'XIR_创新金融部_中保登', hengtaiCode: 'ABS20260519001', externalCode: '1101010901', dept: '创新金融业务总部', group: 'fb账户', expireDate: '2027-06-30', redeemable: true, status: '在投', nav: 1.0512, navDate: '2026-05-17', holdAmount: 7639500, cleanPrice: 99.80, planAmount: 10000000, usedAmount: 7639500, counterparty: 'CP001', tradeLimit: 5000000, accountMapping: '{"debit":"1101-交易性金融资产","credit":"1002-银行存款"}', poolUser: '刘伟', poolTime: '2025-09-10', description: '场景：在投+ABS中保登', tradeMarket: '中保登', currency: 'CNY', establishDate: '2025-09-10', startDate: '2025-09-10', actualMaturityDate: '2027-06-30', faceValue: 100, totalScale: 8000000000, creditRating: 'AAA', originator: '远东国际融资租赁有限公司', underlyingAssetType: '融资租赁债权', trancheLevel: '优先A级', annualYield: 3.85, remark: '', totalSubscribed: 10000000, totalRedeemed: 0, totalPrincipal: 2360500, totalInterest: 243300.68 },
    { id: 'P004', name: '演示-在投-碳金融', shortName: '演示-在投-碳金融', assetType: '碳金融业务', productType: '固收类', accountType: 'XIR_创新金融部碳金融', hengtaiCode: 'CF20260315001', externalCode: '', dept: '创新金融业务总部', group: 'fb账户', expireDate: '2027-03-15', redeemable: true, status: '在投', nav: 1.0000, navDate: '2026-05-20', holdAmount: 5000000, planAmount: 8000000, usedAmount: 5000000, counterparty: 'CP006', tradeLimit: 0, accountMapping: '', poolUser: '刘伟', poolTime: '2026-03-15', description: '场景：在投+碳金融', currency: 'CNY', regionalMarket: 'IB 银行间', counterpartyIbor: '上海环境能源交易所', annualYield: 4.2, remark: '', totalSubscribed: 5000000, totalRedeemed: 0, totalPrincipal: 0, totalInterest: 0 },
    { id: 'P005', name: '演示-无计划-专户', shortName: '演示-无计划-专户', assetType: '专户资管产品', productType: 'FOF', accountType: 'XIR_创新金融部FOF组合1', hengtaiCode: 'XT20250910002', externalCode: '', dept: '创新金融业务总部', group: 'xn账户', expireDate: '', redeemable: true, status: '无计划', nav: 1.0156, navDate: '2026-05-16', holdAmount: 0, planAmount: 0, usedAmount: 0, counterparty: '', tradeLimit: 0, accountMapping: '', poolUser: '刘伟', poolTime: '2025-09-10', description: '场景：无计划+可发起新计划', tradeMarket: 'FOF', currency: 'CNY', establishDate: '2025-09-10', manager: '国泰君安证券股份有限公司', remark: '', totalSubscribed: 0, totalRedeemed: 0, totalPrincipal: 0, totalInterest: 0 },
    { id: 'P006', name: '演示-草稿-专户', shortName: '演示-草稿-专户', assetType: '专户资管产品', productType: '固收类', accountType: 'XIR_创新金融部专户(固收类)', hengtaiCode: 'XT20251105001', externalCode: '', dept: '创新金融业务总部', group: '专户投资组', expireDate: '', redeemable: true, status: '草稿', nav: 1.0000, navDate: '', holdAmount: 0, planAmount: 0, usedAmount: 0, counterparty: '', tradeLimit: 0, accountMapping: '', poolUser: '刘伟', poolTime: '2025-11-05', description: '场景：入池信息草稿', totalSubscribed: 0, totalRedeemed: 0, totalPrincipal: 0, totalInterest: 0 },
    { id: 'P007', name: '演示-景明普惠金融2号资产支持计划次级', shortName: '演示-在投-ABS-次级', parentId: 'MP001', assetType: 'ABS(中保登)', productType: '非标准资产支持证券', accountType: 'XIR_创新金融部_中保登', hengtaiCode: 'ABS20260519002', externalCode: '1101010902', dept: '创新金融业务总部', group: 'fb账户', expireDate: '2027-06-30', redeemable: true, status: '在投', nav: 1.0000, navDate: '2026-05-17', holdAmount: 2000000, planAmount: 3000000, usedAmount: 2000000, counterparty: 'CP001', tradeLimit: 0, accountMapping: '', poolUser: '刘伟', poolTime: '2025-09-10', description: '场景：同一母产品下的次级子档', tradeMarket: '中保登', currency: 'CNY', establishDate: '2025-09-10', startDate: '2025-09-10', actualMaturityDate: '2027-06-30', faceValue: 100, totalScale: 2000000000, creditRating: 'NR', trancheLevel: '次级', annualYield: 0, remark: '', totalSubscribed: 2000000, totalRedeemed: 0, totalPrincipal: 0, totalInterest: 0 },
    // 无优先级分档的结构化产品：按单产品建档，不生成母产品，集中度取自身存续总份额
    { id: 'P008', name: '演示-中保登单产品资产支持计划', shortName: '演示-单产品ABS', structureType: '单产品', assetType: 'ABS(中保登)', productType: '非标准资产支持证券', accountType: 'XIR_创新金融部_中保登', hengtaiCode: 'ABS20251210001', externalCode: '1101010903', dept: '创新金融业务总部', group: 'fb账户', expireDate: '2028-06-30', redeemable: true, status: '在投', nav: 1.0200, navDate: '2026-05-17', holdAmount: 6500000, cleanPrice: 100.10, planAmount: 10000000, usedAmount: 6500000, counterparty: 'CP001', tradeLimit: 0, accountMapping: '', poolUser: '刘伟', poolTime: '2025-12-10', description: '场景：结构化产品无优先级分档，按单产品建档', tradeMarket: '中保登', currency: 'CNY', establishDate: '2025-12-10', startDate: '2025-12-10', initialIssueSize: 2000000000, outstandingShares: 2000, faceValue: 100, creditRating: 'AA+', annualYield: 4.1, originator: '上海某融资租赁有限公司', underlyingAssetType: '融资租赁债权', manager: '华泰证券资产管理有限公司', remark: '无优先级分档，不生成母子产品', totalSubscribed: 6500000, totalRedeemed: 0, totalPrincipal: 0, totalInterest: 0 }
];

// ===== 母产品（结构化 ABS 专项计划）与子档（优先/夹层/次级） =====
// 母产品字段：初始发行规模（入池一次性填写）、产品当前存续总份额（业务维护）、公共基础信息；
// 子档仍保存交易、持仓、兑付、评级、收益率等档位级信息。
var PARENT_PRODUCTS = [
    { id: 'MP001', name: '演示-景明普惠金融2号资产支持计划', shortName: '景明普惠2号', accountType: 'XIR_创新金融部_中保登', initialIssueSize: 10000000000, outstandingShares: 10000, faceValue: 100, originator: '远东国际融资租赁有限公司', underlyingAssetType: '融资租赁债权', manager: '华泰证券资产管理有限公司', startDate: '2025-09-10', tradeMarket: '中保登', currency: 'CNY', remark: '集中度 = 本行持有份额 ÷ 产品当前存续总份额（分母由业务手工维护，后续自动更新）' }
];
function getParentProduct(parentId) {
    return PARENT_PRODUCTS.find(function(p) { return p.id === parentId; }) || null;
}
function getChildProducts(parentId) {
    return PRODUCTS.filter(function(p) { return p.parentId === parentId; });
}

// 结构化产品：账套大类为“结构化（保交所）”
function isStructuredProduct(product) {
    return !!product && getAccountCategory(product.accountType) === '结构化（保交所）';
}

// 无优先级分档的结构化产品：按单产品建档，不关联母产品
function isSingleStructuredProduct(product) {
    return !!product && !product.parentId && product.structureType === '单产品' && isStructuredProduct(product);
}

// 产品集中度：有分档取母产品汇总，单产品取自身字段，其他返回 null
function getProductConcentrationStats(product) {
    if (!product) return null;
    if (product.parentId) return getParentStats(product.parentId);
    if (!isSingleStructuredProduct(product)) return null;
    var holdShares = getProductHoldShares(product);
    var outstandingShares = Number(product.outstandingShares) || 0;
    var stats = {
        holdAmount: product.holdAmount || 0,
        holdShares: holdShares,
        outstandingShares: outstandingShares,
        faceValue: Number(product.faceValue) || 100,
        concentration: null,
        concentrationText: '—'
    };
    if (outstandingShares > 0) {
        stats.concentration = holdShares / outstandingShares * 100;
        stats.concentrationText = stats.concentration.toFixed(2) + '%';
    }
    return stats;
}

// 本行持有份额（万份）：优先取手工份额，否则按持仓金额 ÷ 面值折算
function getProductHoldShares(product) {
    if (!product) return 0;
    if (product.holdShares !== null && product.holdShares !== undefined && product.holdShares !== '') return Number(product.holdShares) || 0;
    var face = Number(product.faceValue) || 100;
    return (Number(product.holdAmount) || 0) / face / 10000;
}

function getParentFaceValue(parentId) {
    var parent = getParentProduct(parentId);
    if (parent && Number(parent.faceValue) > 0) return Number(parent.faceValue);
    var child = getChildProducts(parentId).find(function(c) { return Number(c.faceValue) > 0; });
    return child ? Number(child.faceValue) : 100;
}

function getParentStats(parentId) {
    var parent = getParentProduct(parentId);
    if (!parent) return null;
    var children = getChildProducts(parentId);
    var stats = { holdAmount: 0, holdShares: 0, outstandingShares: parent.outstandingShares || 0, faceValue: getParentFaceValue(parentId), planAmount: 0, usedAmount: 0, totalPrincipal: 0, totalInterest: 0, concentration: null, concentrationText: '—' };
    children.forEach(function(c) {
        stats.holdAmount += c.holdAmount || 0;
        stats.holdShares += getProductHoldShares(c);
        stats.planAmount += c.planAmount || 0;
        stats.usedAmount += c.usedAmount || 0;
        stats.totalPrincipal += c.totalPrincipal || 0;
        stats.totalInterest += c.totalInterest || 0;
    });
    if ((parent.outstandingShares || 0) > 0) {
        stats.concentration = stats.holdShares / parent.outstandingShares * 100;
        stats.concentrationText = stats.concentration.toFixed(2) + '%';
    }
    return stats;
}

function getProductDisplayName(product) {
    if (!product) return '';
    if (!product.parentId) return (product.shortName || product.name || '') + (isSingleStructuredProduct(product) ? '（单产品）' : '');
    var parent = getParentProduct(product.parentId);
    if (!parent) return product.name || product.shortName || '';
    return parent.name + ' / ' + (product.trancheLevel || product.shortName || '-') + ' / ' + (product.hengtaiCode || '-');
}

// 兑息兑付明细：优先取多行明细，兼容历史单产品记录
function getDividendItems(d) {
    if (!d) return [];
    if (Array.isArray(d.items) && d.items.length) return d.items;
    if (d.productId) {
        return [{ productId: d.productId, productName: d.productName || '', principal: d.payPrincipal || 0, interest: d.payInterest || 0, remark: '' }];
    }
    return [];
}

// 单据提交时记录产品当前存续总份额、我方持有份额和当前集中度
function getParentSubmitData(product) {
    if (!product || !product.parentId) return null;
    var parent = getParentProduct(product.parentId);
    var stats = getParentStats(product.parentId);
    if (!parent || !stats) return null;
    var now = new Date();
    var recordTime = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0') + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    var data = {
        parentId: parent.id,
        parentName: parent.name,
        initialIssueSize: parent.initialIssueSize || 0,
        outstandingShares: parent.outstandingShares || 0,
        holdAmount: stats.holdAmount,
        holdShares: stats.holdShares,
        concentration: stats.concentration,
        concentrationText: stats.concentrationText,
        recordTime: recordTime
    };
    return data;
}

function getPlanProductDetail(plan, productId) {
    if (!plan) return null;
    return (plan.productDetails || []).find(function(d) { return d.id === productId; }) || null;
}

function getPlanQuotaError(plan, productId, amount) {
    if (!plan || !(amount > 0)) return '';
    var totalRemaining = Math.max((plan.totalAmount || 0) - (plan.usedAmount || 0), 0);
    if (amount > totalRemaining + 0.01) {
        return '申报金额超出' + (plan.parentId ? '母产品' : '') + '计划剩余额度（' + formatMoney(totalRemaining) + '），请调整';
    }
    var detail = getPlanProductDetail(plan, productId);
    if (detail && detail.amount !== null && detail.amount !== undefined && detail.amount !== '') {
        var childRemaining = Math.max((Number(detail.amount) || 0) - (detail.usedAmount || 0), 0);
        if (amount > childRemaining + 0.01) {
            return '申报金额超出子档计划剩余额度（' + formatMoney(childRemaining) + '），请调整';
        }
    }
    return '';
}

// 买入成交时同时更新计划总额度与对应子档额度；同一笔交易只更新一次
function applyPlanTradeUsage(trade, amount) {
    if (!trade || trade.type === '赎回' || trade.quotaApplied) return '';
    var plan = PLANS.find(function(p) { return p.id === trade.planId; });
    if (!plan) return '';
    var error = getPlanQuotaError(plan, trade.productId, amount);
    if (error) return error;
    plan.usedAmount = (plan.usedAmount || 0) + amount;
    var detail = getPlanProductDetail(plan, trade.productId);
    if (detail) detail.usedAmount = (detail.usedAmount || 0) + amount;
    trade.quotaApplied = true;
    return '';
}

// ===== 持仓批次（产品×买入批次×剩余金额；兑息兑付确认时按批次勾选，兑付本金按勾选行占比分摊扣减） =====
var HOLD_LOTS = [
    { id: 'LOT20260420001', productId: 'P002', buyDate: '2026-04-20', tranche: '信托1期', amount: 4000000 },
    { id: 'LOT20260610001', productId: 'P002', buyDate: '2026-06-10', tranche: '信托2期', amount: 2000000 },
    { id: 'LOT20250910001', productId: 'P003', buyDate: '2025-09-10', tranche: '优先A1', amount: 4750000 },
    { id: 'LOT20260315001', productId: 'P003', buyDate: '2026-03-15', tranche: '优先A2', amount: 2889500 }
];
function getProductLots(productId) {
    return HOLD_LOTS.filter(function(l) { return l.productId === productId && l.amount > 0; });
}

var COUNTERPARTIES = [
    { id: 'CP001', name: '国泰君安证券股份有限公司', shortName: '国泰君安', type: '证券公司', productCount: 1, status: '在池', poolType: 'AAA', reason: '历史已入池对手方', attachment: '', contact: '张经理', phone: '021-3867-xxxx', email: 'zhang@gtja.com', planFile: '国泰君安用资计划书.pdf', poolUser: '刘伟', poolTime: '2025-09-08 10:00', changeStatus: '', activeChangeId: '', changeHistory: [{ time: '2026-12-20 15:20', user: '李华', approver: '孙磊', result: '通过', beforePoolType: 'AA+', afterPoolType: 'AAA', remark: '评级上调' }] },
    { id: 'CP002', name: '第一创业证券股份有限公司', shortName: '第一创业', type: '证券公司', productCount: 2, status: '在池', poolType: 'AA+', reason: '历史已入池对手方', attachment: '', contact: '王经理', phone: '0755-2583-xxxx', email: 'wang@fcsc.com', planFile: '第一创业用资计划书.pdf', poolUser: '刘伟', poolTime: '2025-06-10 14:00', changeStatus: '变更审批中', activeChangeId: 'APR20261222004', changeHistory: [] },
    { id: 'CP003', name: '国金证券股份有限公司', shortName: '国金证券', type: '证券公司', productCount: 2, status: '在池', poolType: 'AA', reason: '历史已入池对手方', attachment: '', contact: '李经理', phone: '028-8669-xxxx', email: 'li@gjzq.com', planFile: '国金证券用资计划书.pdf', poolUser: '刘伟', poolTime: '2026-01-15 09:00', changeStatus: '', activeChangeId: '', changeHistory: [] },
    { id: 'CP004', name: '中金公司财富管理部', shortName: '中金财富', type: '证券公司', productCount: 1, status: '在池', poolType: 'AAA', reason: '历史已入池对手方', attachment: '', contact: '赵经理', phone: '010-6505-xxxx', email: 'zhao@cicc.com', planFile: '中金财富用资计划书.pdf', poolUser: '刘伟', poolTime: '2025-09-10 11:00', changeStatus: '', activeChangeId: '', changeHistory: [] },
    { id: 'CP005', name: '中信证券资产管理有限公司', shortName: '中信资管', type: '资管公司', productCount: 1, status: '在池', poolType: 'AA+', reason: '历史已入池对手方', attachment: '', contact: '陈经理', phone: '010-6083-xxxx', email: 'chen@citics.com', planFile: '中信资管用资计划书.pdf', poolUser: '刘伟', poolTime: '2025-09-10 11:00', changeStatus: '', activeChangeId: '', changeHistory: [] },
    { id: 'CP007', name: '华泰证券资产管理有限公司', shortName: '华泰资管', type: '资管公司', productCount: 0, status: '在池', poolType: 'AA', reason: '历史已入池对手方', attachment: '', contact: '周经理', phone: '025-8338-xxxx', email: 'zhou@htsam.com', planFile: '华泰资管用资计划书.pdf', poolUser: '刘伟', poolTime: '2025-03-10 09:00', changeStatus: '', activeChangeId: '', changeHistory: [] }
];

var COUNTERPARTY_TYPE_OPTIONS = ['AAA', 'AA+', 'AA'];
var COUNTERPARTY_APPLICATIONS = [
    { id: 'CPA20261221001', name: '华鑫信托-信益嘉7号集合资金信托计划', poolType: 'AA', reason: '买入外贸信托-智琨6号集合资金信托计划第34期不超过750万份', attachment: '华鑫信托-信益嘉7号入池说明.pdf', status: '审批中', currentStep: '投资经理审批', applicant: '李华', applyTime: '2026-12-21 09:30', updateTime: '2026-12-21 09:30', round: 1, submittedOnce: true, poolId: '', poolTime: '' },
    { id: 'CPA20261221002', name: '中金财富证券有限公司', poolType: 'AA+', reason: '拟开展收益凭证及资管产品交易，申请纳入交易对手方池。', attachment: '', status: '草稿', currentStep: '草稿', applicant: '李华', applyTime: '2026-12-21 10:15', updateTime: '2026-12-21 10:15', round: 1, submittedOnce: false, poolId: '', poolTime: '' },
    { id: 'CPA20261220001', name: '申万宏源证券有限公司', poolType: 'AA+', reason: '拟开展收益凭证交易，申请纳入交易对手方池。', attachment: '申万宏源入池申请材料.pdf', status: '已驳回', currentStep: '已驳回', applicant: '李华', applyTime: '2026-12-20 09:10', updateTime: '2026-12-20 10:20', round: 2, submittedOnce: true, poolId: '', poolTime: '' },
    { id: 'CPA20261219001', name: '平安信托有限责任公司', poolType: 'AA', reason: '拟开展信托计划投资，申请纳入交易对手方池。', attachment: '', status: '已撤回', currentStep: '已撤回', applicant: '李华', applyTime: '2026-12-19 14:00', updateTime: '2026-12-19 15:10', round: 1, submittedOnce: true, poolId: '', poolTime: '' }
];

COUNTERPARTIES.forEach(function(cp) {
    cp.poolType = cp.poolType || 'AA';
    cp.reason = cp.reason || '历史已入池对手方';
    cp.attachment = cp.attachment || '';
    cp.changeStatus = cp.changeStatus || '';
    cp.changeHistory = cp.changeHistory || [];
});
COUNTERPARTY_APPLICATIONS.forEach(function(app) {
    app.round = app.round || 1;
    app.submittedOnce = !!app.submittedOnce || app.status !== '草稿';
});

function getCounterpartyStepRole(stepTitle) {
    var map = { '投资经理审批': 'investment_manager', '部门风控审批': 'risk_control', '部门经理审批': 'department_leader' };
    return map[stepTitle] || null;
}

function canApproveCounterpartyApproval(approval) {
    if (!approval || approval.type !== '对手方入池审批' || approval.status !== '审批中') return false;
    var step = approval.steps.find(function(s) { return s.status === '当前'; });
    var requiredRole = step ? getCounterpartyStepRole(step.title) : null;
    var roleKey = getCurrentRoleKey();
    return roleKey === 'demo' || (requiredRole && roleKey === requiredRole && hasPermission('approveCounterparty'));
}

function getCounterpartyDisplayId(app) {
    return app ? app.id + (app.round > 1 ? '-R' + app.round : '') : '-';
}

function getCounterpartyChangeApproval(cpId) {
    for (var i = APPROVALS.length - 1; i >= 0; i--) {
        var item = APPROVALS[i];
        if (item.type === '对手方入池审批' && item.applyType === '信息变更' && item.object === cpId) return item;
    }
    return null;
}

function getLatestCounterpartyApproval(appId) {
    for (var i = APPROVALS.length - 1; i >= 0; i--) {
        var item = APPROVALS[i];
        if (item.type === '对手方入池审批' && item.object === appId) return item;
    }
    return null;
}

function saveCounterpartyState() {
    try {
        sessionStorage.setItem('oms_cp_v2_pool', JSON.stringify(COUNTERPARTIES));
        sessionStorage.setItem('oms_cp_v2_apps', JSON.stringify(COUNTERPARTY_APPLICATIONS));
        sessionStorage.setItem('oms_cp_v2_types', JSON.stringify(COUNTERPARTY_TYPE_OPTIONS));
        sessionStorage.setItem('oms_cp_v2_approvals', JSON.stringify(APPROVALS.filter(function(a) { return a.type === '对手方入池审批'; })));
    } catch (e) {}
}

function loadCounterpartyState() {
    try {
        var pool = JSON.parse(sessionStorage.getItem('oms_cp_v2_pool') || 'null');
        var apps = JSON.parse(sessionStorage.getItem('oms_cp_v2_apps') || 'null');
        var types = JSON.parse(sessionStorage.getItem('oms_cp_v2_types') || 'null');
        var cpApprovals = JSON.parse(sessionStorage.getItem('oms_cp_v2_approvals') || 'null');
        if (pool) {
            COUNTERPARTIES.length = 0;
            pool.forEach(function(item) { COUNTERPARTIES.push(item); });
        }
        if (apps) {
            COUNTERPARTY_APPLICATIONS.length = 0;
            apps.forEach(function(item) { COUNTERPARTY_APPLICATIONS.push(item); });
        }
        if (types && types.length) COUNTERPARTY_TYPE_OPTIONS = types;
        if (cpApprovals) {
            for (var i = APPROVALS.length - 1; i >= 0; i--) {
                if (APPROVALS[i].type === '对手方入池审批') APPROVALS.splice(i, 1);
            }
            cpApprovals.forEach(function(item) { APPROVALS.push(item); });
        }
    } catch (e) {}
}

function cpNowText() {
    var d = new Date();
    function pad(n) { return String(n).padStart(2, '0'); }
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
}

// 审批中的申请与正式对手方池分离；部门经理审批通过后才写入正式池
function syncCounterpartyApproval(approval) {
    if (!approval || approval.type !== '对手方入池审批') return;
    if (approval.applyType === '信息变更') {
        var cp = COUNTERPARTIES.find(function(item) { return item.id === approval.object; });
        if (!cp) return;
        if (approval.status === '审批中') {
            cp.changeStatus = '变更审批中';
            cp.activeChangeId = approval.id;
            return;
        }
        var before = approval.before || {};
        var after = approval.pendingChange || {};
        var lastStep = approval.steps[approval.steps.length - 1] || {};
        var completedStep = null;
        approval.steps.forEach(function(step) {
            if (step.status === '已完成' && step.time) completedStep = step;
        });
        var rejectStep = null;
        approval.steps.forEach(function(step) {
            if (step.result === '驳回') rejectStep = step;
        });
        if (approval.status === '已通过') {
            cp.poolType = after.poolType || cp.poolType;
            cp.reason = after.reason || cp.reason;
            cp.attachment = after.attachment || '';
        }
        cp.changeStatus = '';
        cp.activeChangeId = '';
        cp.changeHistory = cp.changeHistory || [];
        cp.changeHistory.unshift({
            time: (completedStep && completedStep.time) || cpNowText(),
            user: approval.applicant || '-',
            approver: (completedStep && completedStep.user) || lastStep.user || '-',
            result: approval.status === '已通过' ? '通过' : (approval.status === '已驳回' ? '驳回' : approval.status),
            beforePoolType: before.poolType || cp.poolType,
            afterPoolType: approval.status === '已通过' ? (after.poolType || cp.poolType) : (before.poolType || cp.poolType),
            remark: approval.terminateReason || (rejectStep && rejectStep.reason) || ''
        });
        saveCounterpartyState();
        return;
    }

    var app = COUNTERPARTY_APPLICATIONS.find(function(item) { return item.id === approval.object; });
    if (!app) return;
    if (approval.status === '已通过') {
        var lastStep = approval.steps[approval.steps.length - 1] || {};
        var time = lastStep.time || cpNowText();
        app.status = '已入池';
        app.currentStep = '已完成';
        app.poolTime = time;
        var existing = COUNTERPARTIES.find(function(cp) { return cp.name === app.name; });
        if (existing) {
            app.poolId = existing.id;
            existing.status = '在池';
            existing.poolType = app.poolType;
            existing.reason = app.reason;
            existing.attachment = app.attachment || '';
            existing.poolTime = time;
        } else {
            var seq = COUNTERPARTIES.length + 1;
            var poolId = 'CP' + String(seq).padStart(3, '0');
            while (COUNTERPARTIES.some(function(cp) { return cp.id === poolId; })) {
                seq++;
                poolId = 'CP' + String(seq).padStart(3, '0');
            }
            app.poolId = poolId;
            COUNTERPARTIES.push({
                id: poolId, name: app.name, shortName: app.name, type: '交易对手', productCount: 0,
                status: '在池', contact: '', phone: '', email: '', planFile: '', poolUser: lastStep.user || '系统',
                poolTime: time, poolType: app.poolType, reason: app.reason, attachment: app.attachment || '',
                changeStatus: '', activeChangeId: '', changeHistory: []
            });
        }
    } else if (approval.status === '审批中') {
        var current = approval.steps.find(function(s) { return s.status === '当前'; });
        app.status = '审批中';
        app.currentStep = current ? current.title : '-';
    } else {
        app.status = approval.status;
        app.currentStep = approval.status;
    }
    app.updateTime = cpNowText();
    saveCounterpartyState();
}

var PLANS = [
    { id: 'TP20260301001', name: '2026年Q1演示-在投-专户投资计划', dept: '创新金融业务总部', group: '专户投资组', trader: '李华', totalAmount: 20000000, usedAmount: 15000000, status: '已通过', creator: '张明', createTime: '2026-03-01 09:30', submitTime: '2026-03-01 09:30', file: '演示-在投-专户投资计划书.docx', products: ['P001'], productDetails: [{ id: 'P001', amount: 20000000, direction: '申购', operationMode: '开放式', investMode: '直销', holdPeriod: '1年' }], remark: '场景：已通过+可发起交易' },
    { id: 'TP20260425001', name: '2026年4月信托固收投资计划', dept: 'FICC固定收益业务总部', group: '理财投资组', trader: '赵丽', totalAmount: 8000000, usedAmount: 6000000, status: '已通过', creator: '王强', createTime: '2026-04-25 11:00', submitTime: '2026-04-25 11:00', file: '信托固收投资计划书.docx', products: ['P002'], productDetails: [{ id: 'P002', amount: 8000000, direction: '申购', operationMode: '开放式', investMode: '代销', holdPeriod: '6个月' }], remark: '场景：已通过+信托产品' },
    { id: 'TP20260515001', name: '2026年5月ABS专项投资计划', parentId: 'MP001', dept: '创新金融业务总部', group: 'fb账户', trader: '李华', totalAmount: 15000000, subscribeAmount: 15000000, usedAmount: 8000000, status: '待审批', creator: '张明', createTime: '2026-05-15 09:30', submitTime: '2026-05-15 09:30', file: 'ABS专项投资计划书.docx', products: ['P003', 'P007'], productDetails: [{ id: 'P003', amount: 10000000, usedAmount: 8000000, direction: '申购', operationMode: '封闭式', investMode: '直销', holdPeriod: '2年' }, { id: 'P007', amount: 5000000, usedAmount: 0, direction: '申购', operationMode: '封闭式', investMode: '直销', holdPeriod: '2年' }], remark: '场景：母产品整体申请，优先A级与次级分别控制额度' },
    // 演示用：结构化母子产品已通过计划，支撑 ABS 子产品申购/赎回审批中心样例
    { id: 'TP20260915001', name: '2026年9月ABS母子产品投资计划', parentId: 'MP001', dept: '创新金融业务总部', group: 'fb账户', trader: '李华', totalAmount: 15000000, subscribeAmount: 15000000, usedAmount: 8000000, status: '已通过', creator: '张明', createTime: '2026-09-15 09:00', submitTime: '2026-09-15 09:30', file: 'ABS母子产品投资计划书.docx', products: ['P003', 'P007'], productDetails: [{ id: 'P003', amount: 10000000, usedAmount: 8000000, direction: '申购', operationMode: '封闭式', investMode: '直销', holdPeriod: '2年' }, { id: 'P007', amount: 5000000, usedAmount: 0, direction: '申购', operationMode: '封闭式', investMode: '直销', holdPeriod: '2年' }], remark: '场景：结构化母子产品已通过计划，可发起 ABS 子产品申购/赎回' },
    // 演示用：无优先级分档的结构化单产品已通过计划，支撑单产品申购/赎回
    { id: 'TP20251210001', name: '2025年12月单产品ABS投资计划', dept: '创新金融业务总部', group: 'fb账户', trader: '李华', totalAmount: 10000000, usedAmount: 6500000, status: '已通过', creator: '张明', createTime: '2025-12-10 09:30', submitTime: '2025-12-10 09:30', file: '单产品ABS投资计划书.docx', products: ['P008'], productDetails: [{ id: 'P008', amount: 10000000, usedAmount: 6500000, direction: '申购', operationMode: '封闭式', investMode: '直销', holdPeriod: '3年' }], remark: '场景：结构化单产品（无优先级分档）计划' },
    { id: 'TP20260518001', name: '2026年5月FICC固收投资计划', dept: 'FICC固定收益业务总部', group: '理财投资组', trader: '赵丽', totalAmount: 25000000, usedAmount: 0, status: '已驳回', creator: '王强', createTime: '2026-05-18 10:00', submitTime: '', file: 'FICC固收投资计划书.pdf', products: ['P002'], productDetails: [{ id: 'P002', amount: 25000000, direction: '申购', operationMode: '开放式', investMode: '直销', holdPeriod: '1年' }], remark: '场景：已驳回' },
    { id: 'TP20260520001', name: '2026年5月碳金融投资计划', dept: '创新金融业务总部', group: 'fb账户', trader: '李华', totalAmount: 5000000, usedAmount: 0, status: '已终止', creator: '张明', createTime: '2026-05-20 10:00', submitTime: '2026-05-20 10:00', file: '碳金融投资计划书.docx', products: ['P004'], productDetails: [{ id: 'P004', amount: 5000000, direction: '申购', operationMode: '开放式', investMode: '直销', holdPeriod: '3个月' }], remark: '场景：已终止' },
    { id: 'TP20260601001', name: '2026年6月新计划草稿', dept: '创新金融业务总部', group: '专户投资组', trader: '李华', totalAmount: 5000000, usedAmount: 0, status: '草稿', creator: '张明', createTime: '2026-06-01 09:00', submitTime: '', file: '新计划草稿.docx', products: ['P005'], productDetails: [{ id: 'P005', amount: 5000000, direction: '申购', operationMode: '开放式', investMode: '代销', holdPeriod: '6个月' }], remark: '场景：草稿未提交' },
    // 演示用：全部字段已预填，列表直接点"提交审批"即可进入风控审批节点（demo账号可连续点通过走完流程）
    { id: 'TP20260911001', name: '2026年演示-预填完整投资计划', dept: '创新金融业务总部', group: 'fb账户', trader: '李华', totalAmount: 3000000, usedAmount: 0, status: '草稿', creator: '张明', createTime: '2026-09-11 09:00', submitTime: '', file: '2026年演示-预填完整投资计划书.docx', products: ['P004'], productDetails: [{ id: 'P004', amount: 3000000, direction: '申购', operationMode: '开放式', investMode: '直销', holdPeriod: '6个月' }], remark: '演示用：全部字段已预填，直接点提交审批' }
];

// 投资方向统一维护在计划书层级；兼容历史产品行方向数据
PLANS.forEach(function(plan) {
    if (!plan.direction) {
        var directions = (plan.productDetails || []).map(function(d) { return d.direction; }).filter(Boolean);
        plan.direction = directions[0] || '申购';
    }
});

// 兼容单产品历史计划：子档已用额度初始等于计划已用额度
PLANS.forEach(function(plan) {
    var details = plan.productDetails || [];
    if (details.length === 1 && (details[0].usedAmount === undefined || details[0].usedAmount === null)) {
        details[0].usedAmount = plan.usedAmount || 0;
    }
});

var TRADES = [
    // 买入-已结束：全流程完成（三级审批→ERP用款→成交确认→凭证推送）
    { id: 'TRX20260310001', planId: 'TP20260301001', productId: 'P001', productName: '演示-在投-专户', type: '买入', applyAmount: 10000000, shares: '', expectedDate: '', dealAmount: 10000000, status: '已结束', trader: '李华', createTime: '2026-03-10 14:00', remark: '', counterpartyId: 'CP002', counterpartyName: '第一创业', priority: '优先级', assetType: '专户资管产品', erpStep1Status: '已完成', erpStep1Type: '资金划拨(用款)', erpStep1Time: '2026-03-10 15:00', erpStep2Status: '已完成', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '2026-03-10 16:00', traderConfirmStatus: '已确认', actualDealAmount: 10000000, traderConfirmTime: '2026-03-10 17:00', voucherStatus: '已推送' },
    // 买入-交易审批中：三级审批中（当前节点：风控审批）
    { id: 'TRX20260516001', planId: 'TP20260425001', productId: 'P002', productName: '演示-在投-信托', type: '买入', applyAmount: 1000000, shares: '', expectedDate: '', dealAmount: 0, status: '交易审批中', trader: '李华', createTime: '2026-05-16 14:00', remark: '信托加仓，三级审批中（当前节点：风控审批）', counterpartyId: 'CP007', counterpartyName: '华泰资管', priority: '优先级', assetType: '信托', erpStep1Status: '待执行', erpStep1Type: '资金划拨(用款)', erpStep1Time: '', erpStep2Status: '待执行', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成' },
    // 买入-交易执行中：ERP已完成，待交易员确认成交
    { id: 'TRX20260523001', planId: 'TP20260301001', productId: 'P001', productName: '演示-在投-专户', type: '买入', applyAmount: 3000000, shares: '', expectedDate: '', dealAmount: 0, status: '交易执行中', trader: '李华', createTime: '2026-05-23 09:00', remark: 'ERP已完成，待交易员确认成交', counterpartyId: 'CP002', counterpartyName: '第一创业', priority: '优先级', assetType: '专户资管产品', erpStep1Status: '已完成', erpStep1Type: '资金划拨(用款)', erpStep1Time: '2026-05-23 10:00', erpStep2Status: '已完成', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '2026-05-23 11:00', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成' },
    // 买入-未提交（草稿）
    { id: 'TRX20260524001', planId: 'TP20260301001', productId: 'P001', productName: '演示-在投-专户', type: '买入', applyAmount: 1000000, shares: '', expectedDate: '', dealAmount: 0, status: '未提交', trader: '李华', createTime: '2026-05-24 16:30', remark: '草稿待完善', counterpartyId: 'CP002', counterpartyName: '第一创业', priority: '', assetType: '专户资管产品', erpStep1Status: '待执行', erpStep1Type: '资金划拨(用款)', erpStep1Time: '', erpStep2Status: '待执行', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成' },
    // 买入-已驳回（风控驳回：申报金额超投资计划剩余额度）
    { id: 'TRX20260514001', planId: 'TP20260301001', productId: 'P001', productName: '演示-在投-专户', type: '买入', applyAmount: 8000000, shares: '', expectedDate: '', dealAmount: 0, status: '已驳回', trader: '李华', createTime: '2026-05-14 15:00', remark: '风控驳回：申报金额超投资计划剩余额度', counterpartyId: 'CP002', counterpartyName: '第一创业', priority: '', assetType: '专户资管产品', erpStep1Status: '待执行', erpStep1Type: '资金划拨(用款)', erpStep1Time: '', erpStep2Status: '待执行', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成' },
    // 买入-已撤回（发起人撤回）
    { id: 'TRX20260512001', planId: 'TP20260425001', productId: 'P002', productName: '演示-在投-信托', type: '买入', applyAmount: 500000, shares: '', expectedDate: '', dealAmount: 0, status: '已撤回', trader: '李华', createTime: '2026-05-12 11:00', remark: '市场波动撤回', counterpartyId: 'CP007', counterpartyName: '华泰资管', priority: '', assetType: '信托', erpStep1Status: '待执行', erpStep1Type: '资金划拨(用款)', erpStep1Time: '', erpStep2Status: '待执行', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成' },
    // 赎回-交易执行中：三级审批已通过，待财务对账确认（填写对账表单即代表交易执行成功）
    { id: 'TRX20260527001', planId: 'TP20260301001', productId: 'P001', productName: '演示-在投-专户', type: '赎回', applyAmount: 2500000, shares: '2500000', expectedDate: '2026-06-01', dealAmount: 0, status: '交易执行中', trader: '李华', createTime: '2026-05-27 14:00', remark: '三级审批已通过，待财务对账确认（交易执行中）', counterpartyId: 'CP002', counterpartyName: '第一创业', priority: '', assetType: '专户资管产品', erpStep1Status: '不适用', erpStep1Type: '', erpStep1Time: '', erpStep2Status: '不适用', erpStep2Type: '', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成', financeConfirmStatus: '待确认', financeConfirmUser: '', financeConfirmTime: '', statementFile: '', actualArrivalAmount: 0, actualArrivalShares: 0, actualArrivalDate: '', redeemFee: 0, diffRemark: '', traderSupplementStatus: '待补充', traderSupplementTime: '', supplementFile: '', supplementRemark: '', actualNav: 0 },
    // 赎回-待交易员补充信息：财务对账确认已完成
    { id: 'TRX20260601001', planId: 'TP20260425001', productId: 'P002', productName: '演示-在投-信托', type: '赎回', applyAmount: 3000000, shares: '3000000', expectedDate: '2026-06-03', dealAmount: 0, status: '待交易员补充信息', trader: '李华', createTime: '2026-06-01 09:30', remark: '财务已确认对账（实际到账2,962,800元），待交易员补充信息', counterpartyId: 'CP007', counterpartyName: '华泰资管', priority: '', assetType: '信托', erpStep1Status: '不适用', erpStep1Type: '', erpStep1Time: '', erpStep2Status: '不适用', erpStep2Type: '', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成', financeConfirmStatus: '已确认', financeConfirmUser: '赵静', financeConfirmTime: '2026-06-03 15:00', statementFile: '银行回单_赎回到账_2962800.pdf', actualArrivalAmount: 2962800, actualArrivalShares: 3000000, actualArrivalDate: '2026-06-03', redeemFee: 0, diffRemark: '实际到账按净值0.9876折算，与申请金额差异37,200元', traderSupplementStatus: '待补充', traderSupplementTime: '', supplementFile: '', supplementRemark: '', actualNav: 0 },
    // 赎回-已结束：交易员补充信息确认后流程结束（持仓核销、凭证已生成）
    { id: 'TRX20260602001', planId: 'TP20260425001', productId: 'P002', productName: '演示-在投-信托', type: '赎回', applyAmount: 2000000, shares: '2000000', expectedDate: '2026-06-05', dealAmount: 1975200, status: '已结束', trader: '李华', createTime: '2026-06-02 10:00', remark: '交易员补充信息确认完成，流程结束', counterpartyId: 'CP007', counterpartyName: '华泰资管', priority: '', assetType: '信托', erpStep1Status: '不适用', erpStep1Type: '', erpStep1Time: '', erpStep2Status: '不适用', erpStep2Type: '', erpStep2Time: '', traderConfirmStatus: '已确认', actualDealAmount: 1975200, traderConfirmTime: '2026-06-05 11:00', voucherStatus: '已生成', financeConfirmStatus: '已确认', financeConfirmUser: '赵静', financeConfirmTime: '2026-06-05 09:40', statementFile: '银行回单_赎回到账_1975200.pdf', actualArrivalAmount: 1975200, actualArrivalShares: 2000000, actualArrivalDate: '2026-06-05', redeemFee: 0, diffRemark: '按净值0.9876折算', traderSupplementStatus: '已补充', traderSupplementTime: '2026-06-05 11:00', supplementFile: '赎回确认单_20260605.pdf', supplementRemark: '净值0.9876确认无误', actualNav: 0.9876 },
    // 赎回-已终止：发起人主动终止
    { id: 'TRX20260521001', planId: 'TP20260301001', productId: 'P001', productName: '演示-在投-专户', type: '赎回', applyAmount: 2000000, shares: '2000000', expectedDate: '', dealAmount: 0, status: '已终止', trader: '李华', createTime: '2026-05-21 09:30', remark: '发起人主动终止', counterpartyId: 'CP002', counterpartyName: '第一创业', priority: '', assetType: '专户资管产品', erpStep1Status: '不适用', erpStep1Type: '', erpStep1Time: '', erpStep2Status: '不适用', erpStep2Type: '', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成', financeConfirmStatus: '待确认', financeConfirmUser: '', financeConfirmTime: '', statementFile: '', actualArrivalAmount: 0, actualArrivalShares: 0, actualArrivalDate: '', redeemFee: 0, diffRemark: '', traderSupplementStatus: '待补充', traderSupplementTime: '', supplementFile: '', supplementRemark: '', actualNav: 0 },
    // 演示用：申购草稿，全部字段已预填（金额100万=价格1.0234×数量977135.04），详情直接点"提交审批"进入投资经理审批
    { id: 'TRX20260911001', planId: 'TP20260301001', productId: 'P001', productName: '演示-在投-专户', type: '买入', applyAmount: 1000000, shares: '977135.04', price: '1.0234', expectedDate: '2026-09-18', dealAmount: 0, status: '未提交', trader: '李华', createTime: '2026-09-11 09:30', remark: '演示用：全部字段已预填，直接点提交审批', counterpartyId: '', counterpartyName: '', priority: '优先级', cpCnaps: '123456789012', assetType: '专户资管产品', erpStep1Status: '待执行', erpStep1Type: '资金划拨(用款)', erpStep1Time: '', erpStep2Status: '待执行', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成' },
    // 演示用：赎回草稿，全部字段已预填（金额103万=净值1.0300×份额100万，是否清盘=否），详情直接点"提交审批"进入投资经理审批
    { id: 'TRX20260911002', planId: 'TP20260425001', productId: 'P002', productName: '演示-在投-信托', type: '赎回', applyAmount: 1030000, shares: '1000000', price: '1.0300', expectedDate: '2026-09-18', dealAmount: 0, status: '未提交', trader: '李华', createTime: '2026-09-11 09:35', remark: '演示用：全部字段已预填，直接点提交审批', counterpartyId: 'CP007', counterpartyName: '华泰资管', priority: '', isClearing: '否', cpCnaps: '987654321098', assetType: '信托', erpStep1Status: '不适用', erpStep1Type: '', erpStep1Time: '', erpStep2Status: '不适用', erpStep2Type: '', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成', financeConfirmStatus: '待确认', financeConfirmUser: '', financeConfirmTime: '', statementFile: '', actualArrivalAmount: 0, actualArrivalShares: 0, actualArrivalDate: '', redeemFee: 0, diffRemark: '', traderSupplementStatus: '待补充', traderSupplementTime: '', supplementFile: '', supplementRemark: '', actualNav: 0 },
    // 买入-已结束（有差额）：申报500万、实际成交480万，差额20万已生成待还款记录（见还款管理）
    { id: 'TRX20261008001', planId: 'TP20260915001', productId: 'P003', productName: '演示-景明普惠金融2号资产支持计划优先A级', type: '买入', applyAmount: 5000000, shares: '', expectedDate: '', dealAmount: 4800000, status: '已结束', trader: '李华', createTime: '2026-10-08 10:00', remark: '差额20万已入待还款资金池', counterpartyId: 'CP001', counterpartyName: '远东租赁', priority: '优先级', assetType: 'ABS(中保登)', erpStep1Status: '已完成', erpStep1Type: '资金划拨(用款)', erpStep1Time: '2026-10-08 11:00', erpStep2Status: '已完成', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '2026-10-08 12:00', traderConfirmStatus: '已确认', actualDealAmount: 4800000, traderConfirmTime: '2026-10-08 17:00', voucherStatus: '已生成' },
    // 演示用：结构化母子产品申购审批中（当前节点：投资经理审批）
    { id: 'TRX20260915002', planId: 'TP20260915001', productId: 'P003', productName: '演示-景明普惠金融2号资产支持计划优先A级', type: '买入', applyAmount: 1000000, shares: '', price: '', expectedDate: '2026-09-25', dealAmount: 0, status: '交易审批中', trader: '李华', createTime: '2026-09-15 10:00', remark: 'ABS优先A级申购，审批中（当前节点：投资经理审批）', counterpartyId: 'CP001', counterpartyName: '国泰君安', priority: '优先级', assetType: 'ABS(中保登)', erpStep1Status: '待执行', erpStep1Type: '资金划拨(用款)', erpStep1Time: '', erpStep2Status: '待执行', erpStep2Type: '创新金融-资金划拨申请', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成', parentSubmitData: { parentId: 'MP001', parentName: '演示-景明普惠金融2号资产支持计划', initialIssueSize: 10000000000, outstandingShares: 10000, holdAmount: 9639500, holdShares: 9.6395, concentration: 0.096395, concentrationText: '0.10%', recordTime: '2026-09-15 10:00' } },
    // 演示用：结构化母子产品赎回审批中（当前节点：投资经理审批）
    { id: 'TRX20260916001', planId: 'TP20260915001', productId: 'P003', productName: '演示-景明普惠金融2号资产支持计划优先A级', type: '赎回', applyAmount: 500000, shares: '500000', price: '', expectedDate: '2026-09-28', dealAmount: 0, status: '交易审批中', trader: '李华', createTime: '2026-09-16 10:00', remark: 'ABS优先A级部分赎回，审批中（当前节点：投资经理审批）', counterpartyId: 'CP001', counterpartyName: '国泰君安', priority: '', isClearing: '否', cpCnaps: '', assetType: 'ABS(中保登)', erpStep1Status: '不适用', erpStep1Type: '', erpStep1Time: '', erpStep2Status: '不适用', erpStep2Type: '', erpStep2Time: '', traderConfirmStatus: '待确认', actualDealAmount: 0, traderConfirmTime: '', voucherStatus: '待生成', financeConfirmStatus: '待确认', financeConfirmUser: '', financeConfirmTime: '', statementFile: '', actualArrivalAmount: 0, actualArrivalShares: 0, actualArrivalDate: '', redeemFee: 0, diffRemark: '', traderSupplementStatus: '待补充', traderSupplementTime: '', supplementFile: '', supplementRemark: '', actualNav: 0, parentSubmitData: { parentId: 'MP001', parentName: '演示-景明普惠金融2号资产支持计划', initialIssueSize: 10000000000, outstandingShares: 10000, holdAmount: 9639500, holdShares: 9.6395, concentration: 0.096395, concentrationText: '0.10%', recordTime: '2026-09-16 10:00' } }
];

var APPROVALS = [
    // ===== 投资计划书审批（每个计划书一条，覆盖 审批中/已通过/已驳回/已终止/草稿） =====
    { id: 'APR20260515001', type: '投资计划书审批', object: 'TP20260515001', objectName: '2026年5月ABS专项投资计划', applicant: '张明', applyTime: '2026-05-15 09:30', status: '审批中', steps: [{title: '投资经理提交', user: '张明', time: '2026-05-15 09:30', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '', status: '当前'}, {title: '部门负责人审批', user: '孙磊', time: '', status: '待处理'}] },
    { id: 'APR20260301001', type: '投资计划书审批', object: 'TP20260301001', objectName: '2026年Q1演示-在投-专户投资计划', applicant: '张明', applyTime: '2026-03-01 09:30', status: '已通过', steps: [{title: '投资经理提交', user: '张明', time: '2026-03-01 09:30', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-03-01 14:20', status: '已完成'}, {title: '部门负责人审批', user: '孙磊', time: '2026-03-02 10:00', status: '已完成'}] },
    { id: 'APR20260425001', type: '投资计划书审批', object: 'TP20260425001', objectName: '2026年4月信托固收投资计划', applicant: '王强', applyTime: '2026-04-25 11:00', status: '已通过', steps: [{title: '投资经理提交', user: '王强', time: '2026-04-25 11:00', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-04-25 15:00', status: '已完成'}, {title: '部门负责人审批', user: '孙磊', time: '2026-04-26 10:00', status: '已完成'}] },
    { id: 'APR20260518001', type: '投资计划书审批', object: 'TP20260518001', objectName: '2026年5月FICC固收投资计划', applicant: '王强', applyTime: '2026-05-18 10:00', status: '已驳回', steps: [{title: '投资经理提交', user: '王强', time: '2026-05-18 10:00', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-05-18 14:30', status: '已完成', result: '驳回', reason: '固收产品集中度过高，建议分散投资'}, {title: '部门负责人审批', user: '孙磊', time: '', status: '待处理'}] },
    { id: 'APR20260520001', type: '投资计划书审批', object: 'TP20260520001', objectName: '2026年5月碳金融投资计划', applicant: '张明', applyTime: '2026-05-20 10:00', status: '已终止', steps: [{title: '投资经理提交', user: '张明', time: '2026-05-20 10:00', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门负责人审批', user: '孙磊', time: '', status: '待处理'}] },
    { id: 'APR20260601001', type: '投资计划书审批', object: 'TP20260601001', objectName: '2026年6月新计划草稿', applicant: '张明', applyTime: '', status: '草稿', steps: [{title: '投资经理提交', user: '张明', time: '', status: '待处理'}, {title: '风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门负责人审批', user: '孙磊', time: '', status: '待处理'}] },
    { id: 'APR20260911001', type: '投资计划书审批', object: 'TP20260911001', objectName: '2026年演示-预填完整投资计划', applicant: '张明', applyTime: '', status: '草稿', steps: [{title: '投资经理提交', user: '张明', time: '', status: '待处理'}, {title: '风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门负责人审批', user: '孙磊', time: '', status: '待处理'}] },
    // 演示用：结构化母子产品已通过计划（对应 TP20260915001）
    { id: 'APR20260915001', type: '投资计划书审批', object: 'TP20260915001', objectName: '2026年9月ABS母子产品投资计划', applicant: '张明', applyTime: '2026-09-15 09:30', status: '已通过', steps: [{title: '投资经理提交', user: '张明', time: '2026-09-15 09:30', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-09-15 14:00', status: '已完成'}, {title: '部门负责人审批', user: '孙磊', time: '2026-09-15 16:30', status: '已完成'}] },
    // 演示用：结构化单产品已通过计划（对应 TP20251210001）
    { id: 'APR20251210001', type: '投资计划书审批', object: 'TP20251210001', objectName: '2025年12月单产品ABS投资计划', applicant: '张明', applyTime: '2025-12-10 09:30', status: '已通过', steps: [{title: '投资经理提交', user: '张明', time: '2025-12-10 09:30', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2025-12-10 14:00', status: '已完成'}, {title: '部门负责人审批', user: '孙磊', time: '2025-12-10 16:30', status: '已完成'}] },
    // ===== 对手方入池审批：交易员发起 → 投资经理 → 部门风控 → 部门经理，末节点通过即入池 =====
    { id: 'APR20261221001', type: '对手方入池审批', applyType: '首次入池', object: 'CPA20261221001', objectName: '华鑫信托-信益嘉7号集合资金信托计划', applicant: '李华', applyTime: '2026-12-21 09:30', status: '审批中', steps: [{title: '交易员发起', user: '李华', time: '2026-12-21 09:30', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '', status: '当前'}, {title: '部门风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}] },
    { id: 'APR20261220001-R2', type: '对手方入池审批', applyType: '首次入池', object: 'CPA20261220001', objectDisplay: 'CPA20261220001-R2', objectName: '申万宏源证券有限公司', applicant: '李华', applyTime: '2026-12-20 09:10', status: '已驳回', steps: [{title: '交易员发起', user: '李华', time: '2026-12-20 09:10', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-12-20 09:35', status: '已完成'}, {title: '部门风控审批', user: '刘伟', time: '2026-12-20 10:20', status: '已完成', result: '驳回', reason: '评级材料不完整，请补充最新评级报告'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}] },
    { id: 'APR20261219001', type: '对手方入池审批', applyType: '首次入池', object: 'CPA20261219001', objectName: '平安信托有限责任公司', applicant: '李华', applyTime: '2026-12-19 14:00', status: '已撤回', steps: [{title: '交易员发起', user: '李华', time: '2026-12-19 14:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '', status: '待处理'}, {title: '部门风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}] },
    { id: 'APR20261222004', type: '对手方入池审批', applyType: '信息变更', object: 'CP002', objectName: '第一创业证券股份有限公司（信息变更）', applicant: '李华', applyTime: '2026-12-22 10:00', status: '审批中', before: {poolType: 'AA+', reason: '历史已入池对手方', attachment: ''}, pendingChange: {poolType: 'AAA', reason: '拟新增收益互换业务，申请提升入池评级', attachment: '第一创业评级上调说明.pdf'}, steps: [{title: '交易员发起', user: '李华', time: '2026-12-22 10:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '', status: '当前'}, {title: '部门风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}] },
    // ===== 产品入池审批（一条已通过、一条审批中） =====
    { id: 'APR20260519001', type: '产品入池审批', object: 'P003', objectName: '演示-在投-ABS', applicant: '刘伟', applyTime: '2026-05-19 09:00', status: '已通过', steps: [{title: '风控提交', user: '刘伟', time: '2026-05-19 09:00', status: '已完成'}, {title: '入池生效', user: '系统', time: '2026-05-19 09:05', status: '已完成'}] },
    { id: 'APR20260521002', type: '产品入池审批', object: 'P005', objectName: '演示-无计划-专户', applicant: '刘伟', applyTime: '2026-05-21 10:00', status: '审批中', steps: [{title: '风控提交', user: '刘伟', time: '2026-05-21 10:00', status: '已完成'}, {title: '入池生效', user: '系统', time: '', status: '当前'}] },
    // ===== 交易审批（与交易列表一一对应，草稿交易无审批记录） =====
    // 买入-已通过（全流程8节点完成）
    { id: 'APR20260310001', type: '交易审批', object: 'TRX20260310001', objectName: '演示-在投-专户-买入', applicant: '李华', applyTime: '2026-03-10 14:00', status: '已通过', steps: [{title: '交易员发起', user: '李华', time: '2026-03-10 14:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-03-10 14:20', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-03-10 14:40', status: '已完成'}, {title: '部门经理审批', user: '孙磊', time: '2026-03-10 14:55', status: '已完成'}, {title: 'ERP流程-资金划拨（用款）', user: '系统', time: '2026-03-10 15:00', status: '已完成'}, {title: 'ERP流程-创新金融（资金划拨申请）', user: '系统', time: '2026-03-10 16:00', status: '已完成'}, {title: '交易员确认（金额修正+合同上传）', user: '李华', time: '2026-03-10 17:00', status: '已完成'}, {title: '流程结束', user: '系统', time: '2026-03-10 17:00', status: '已完成'}] },
    // 买入-审批中（当前节点：风控审批）
    { id: 'APR20260516001', type: '交易审批', object: 'TRX20260516001', objectName: '演示-在投-信托-买入', applicant: '李华', applyTime: '2026-05-16 14:00', status: '审批中', steps: [{title: '交易员发起', user: '李华', time: '2026-05-16 14:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-05-16 15:00', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '', status: '当前'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}, {title: 'ERP流程-资金划拨（用款）', user: '系统', time: '', status: '待处理'}, {title: 'ERP流程-创新金融（资金划拨申请）', user: '系统', time: '', status: '待处理'}, {title: '交易员确认（金额修正+合同上传）', user: '李华', time: '', status: '待处理'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 买入-执行中（ERP完成，当前节点：交易员确认）
    { id: 'APR20260523001', type: '交易审批', object: 'TRX20260523001', objectName: '演示-在投-专户-买入', applicant: '李华', applyTime: '2026-05-23 09:00', status: '执行中', steps: [{title: '交易员发起', user: '李华', time: '2026-05-23 09:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-05-23 09:20', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-05-23 09:40', status: '已完成'}, {title: '部门经理审批', user: '孙磊', time: '2026-05-23 09:55', status: '已完成'}, {title: 'ERP流程-资金划拨（用款）', user: '系统', time: '2026-05-23 10:00', status: '已完成'}, {title: 'ERP流程-创新金融（资金划拨申请）', user: '系统', time: '2026-05-23 11:00', status: '已完成'}, {title: '交易员确认（金额修正+合同上传）', user: '李华', time: '', status: '当前'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 买入-已驳回（风控节点驳回）
    { id: 'APR20260514001', type: '交易审批', object: 'TRX20260514001', objectName: '演示-在投-专户-买入', applicant: '李华', applyTime: '2026-05-14 15:00', status: '已驳回', steps: [{title: '交易员发起', user: '李华', time: '2026-05-14 15:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-05-14 16:00', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-05-14 17:00', status: '已完成', result: '驳回', reason: '申报金额超投资计划剩余额度'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}, {title: 'ERP流程-资金划拨（用款）', user: '系统', time: '', status: '待处理'}, {title: 'ERP流程-创新金融（资金划拨申请）', user: '系统', time: '', status: '待处理'}, {title: '交易员确认（金额修正+合同上传）', user: '李华', time: '', status: '待处理'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 买入-已撤回
    { id: 'APR20260512001', type: '交易审批', object: 'TRX20260512001', objectName: '演示-在投-信托-买入', applicant: '李华', applyTime: '2026-05-12 11:00', status: '已撤回', steps: [{title: '交易员发起', user: '李华', time: '2026-05-12 11:00', status: '已完成', result: '发起人撤回', reason: '市场波动撤回'}, {title: '投资经理审批', user: '张明', time: '', status: '待处理'}, {title: '风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}, {title: 'ERP流程-资金划拨（用款）', user: '系统', time: '', status: '待处理'}, {title: 'ERP流程-创新金融（资金划拨申请）', user: '系统', time: '', status: '待处理'}, {title: '交易员确认（金额修正+合同上传）', user: '李华', time: '', status: '待处理'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 赎回-审批中（三级审批已通过，当前节点：财务对账确认，交易状态=交易执行中）
    { id: 'APR20260527001', type: '交易审批', object: 'TRX20260527001', objectName: '演示-在投-专户-赎回', applicant: '李华', applyTime: '2026-05-27 14:00', status: '审批中', steps: [{title: '交易员发起', user: '李华', time: '2026-05-27 14:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-05-27 15:00', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-05-27 16:00', status: '已完成'}, {title: '部门经理审批', user: '孙磊', time: '2026-05-28 09:30', status: '已完成'}, {title: '交易执行中-财务对账确认', user: '赵静', time: '', status: '当前'}, {title: '交易员补充信息', user: '李华', time: '', status: '待处理'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 赎回-审批中（财务已确认，当前节点：交易员补充信息，交易状态=待交易员补充信息）
    { id: 'APR20260601002', type: '交易审批', object: 'TRX20260601001', objectName: '演示-在投-信托-赎回', applicant: '李华', applyTime: '2026-06-01 09:30', status: '审批中', steps: [{title: '交易员发起', user: '李华', time: '2026-06-01 09:30', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-06-01 10:30', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-06-01 14:00', status: '已完成'}, {title: '部门经理审批', user: '孙磊', time: '2026-06-01 16:00', status: '已完成'}, {title: '交易执行中-财务对账确认', user: '赵静', time: '2026-06-03 15:00', status: '已完成'}, {title: '交易员补充信息', user: '李华', time: '', status: '当前'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 赎回-已通过（全流程结束）
    { id: 'APR20260602001', type: '交易审批', object: 'TRX20260602001', objectName: '演示-在投-信托-赎回', applicant: '李华', applyTime: '2026-06-02 10:00', status: '已通过', steps: [{title: '交易员发起', user: '李华', time: '2026-06-02 10:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-06-02 11:00', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-06-02 14:00', status: '已完成'}, {title: '部门经理审批', user: '孙磊', time: '2026-06-02 16:30', status: '已完成'}, {title: '交易执行中-财务对账确认', user: '赵静', time: '2026-06-05 09:40', status: '已完成'}, {title: '交易员补充信息', user: '李华', time: '2026-06-05 11:00', status: '已完成'}, {title: '流程结束', user: '系统', time: '2026-06-05 11:00', status: '已完成'}] },
    // 赎回-已终止（发起人主动终止）
    { id: 'APR20260521001', type: '交易审批', object: 'TRX20260521001', objectName: '演示-在投-专户-赎回', applicant: '李华', applyTime: '2026-05-21 09:30', status: '已终止', steps: [{title: '交易员发起', user: '李华', time: '2026-05-21 09:30', status: '已完成', result: '发起人终止', reason: '发起人主动终止交易'}, {title: '投资经理审批', user: '张明', time: '', status: '待处理'}, {title: '风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}, {title: '交易执行中-财务对账确认', user: '赵静', time: '', status: '待处理'}, {title: '交易员补充信息', user: '李华', time: '', status: '待处理'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 买入-已通过（有差额，差额20万已生成待还款记录）
    { id: 'APR20261008001', type: '交易审批', object: 'TRX20261008001', objectName: '演示-景明普惠金融2号资产支持计划 / 优先A级 / ABS20260519001-申购', applicant: '李华', applyTime: '2026-10-08 10:00', status: '已通过', steps: [{title: '交易员发起', user: '李华', time: '2026-10-08 10:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '2026-10-08 10:20', status: '已完成'}, {title: '风控审批', user: '刘伟', time: '2026-10-08 10:40', status: '已完成'}, {title: '部门经理审批', user: '孙磊', time: '2026-10-08 10:55', status: '已完成'}, {title: 'ERP流程-资金划拨（用款）', user: '系统', time: '2026-10-08 11:00', status: '已完成'}, {title: 'ERP流程-创新金融（资金划拨申请）', user: '系统', time: '2026-10-08 12:00', status: '已完成'}, {title: '交易员确认（金额修正+合同上传）', user: '李华', time: '2026-10-08 17:00', status: '已完成', opinion: '实际成交480万，差额20万生成待还款记录'}, {title: '流程结束', user: '系统', time: '2026-10-08 17:00', status: '已完成'}] },
    // 演示用：结构化母子产品申购审批中（当前节点：投资经理审批）
    { id: 'APR20260915002', type: '交易审批', object: 'TRX20260915002', objectName: '演示-景明普惠金融2号资产支持计划 / 优先A级 / ABS20260519001-申购', applicant: '李华', applyTime: '2026-09-15 10:00', status: '审批中', steps: [{title: '交易员发起', user: '李华', time: '2026-09-15 10:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '', status: '当前'}, {title: '风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}, {title: 'ERP流程-资金划拨（用款）', user: '系统', time: '', status: '待处理'}, {title: 'ERP流程-创新金融（资金划拨申请）', user: '系统', time: '', status: '待处理'}, {title: '交易员确认（金额修正+合同上传）', user: '李华', time: '', status: '待处理'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] },
    // 演示用：结构化母子产品赎回审批中（当前节点：投资经理审批）
    { id: 'APR20260916001', type: '交易审批', object: 'TRX20260916001', objectName: '演示-景明普惠金融2号资产支持计划 / 优先A级 / ABS20260519001-赎回', applicant: '李华', applyTime: '2026-09-16 10:00', status: '审批中', steps: [{title: '交易员发起', user: '李华', time: '2026-09-16 10:00', status: '已完成'}, {title: '投资经理审批', user: '张明', time: '', status: '当前'}, {title: '风控审批', user: '刘伟', time: '', status: '待处理'}, {title: '部门经理审批', user: '孙磊', time: '', status: '待处理'}, {title: '交易执行中-财务对账确认', user: '赵静', time: '', status: '待处理'}, {title: '交易员补充信息', user: '李华', time: '', status: '待处理'}, {title: '流程结束', user: '系统', time: '', status: '待处理'}] }
];

loadCounterpartyState();

// ===== 待还款资金池（交易/兑付流程完结时自动生成；还款流程独立，由交易员勾选合并发起） =====
// sourceType: 申购差额 / 赎回回款 / 兑息兑付；status: 待还款 / 还款中 / 已还款
var REPAY_ITEMS = [
    { id: 'RPI20261008001', sourceType: '申购差额', sourceId: 'TRX20261008001', productId: 'P003', productName: '演示-在投-ABS', amount: 200000, loanNo: 'YK20261008001', status: '待还款', batchId: '', createTime: '2026-10-08 17:00' },
    { id: 'RPI20260605001', sourceType: '赎回回款', sourceId: 'TRX20260602001', productId: 'P002', productName: '演示-在投-信托', amount: 1975200, loanNo: 'YK20260425001', status: '待还款', batchId: '', createTime: '2026-06-05 11:05' },
    { id: 'RPI20260505001', sourceType: '兑息兑付', sourceId: 'DV20260505001', productId: 'P003', productName: '演示-在投-ABS', amount: 315000.13, loanNo: 'YK20260519001', status: '待还款', batchId: '', createTime: '2026-05-05 15:05', payPrincipal: 250000, payInterest: 65000, arrivalAmount: 315000.13, diffAmount: 0.13, diffRemark: '差额并入利息入账' },
    { id: 'RPI20260915001', sourceType: '申购差额', sourceId: 'TRX20260915001', productId: 'P001', productName: '演示-在投-专户', amount: 500000, loanNo: 'YK20260915001', status: '还款中', batchId: 'RPB20260928001', createTime: '2026-09-15 17:00' },
    { id: 'RPI20260920001', sourceType: '赎回回款', sourceId: 'TRX20260918001', productId: 'P002', productName: '演示-在投-信托', amount: 860000, loanNo: 'YK20260918001', status: '已还款', batchId: 'RPB20260920001', createTime: '2026-09-18 16:30' },
    { id: 'RPI20260922001', sourceType: '申购差额', sourceId: 'TRX20260922001', productId: 'P001', productName: '演示-在投-专户', amount: 120000, loanNo: 'YK20260922001', status: '已还款', batchId: 'RPB20260925001', createTime: '2026-09-22 17:00' },
    { id: 'RPI20260922002', sourceType: '赎回回款', sourceId: 'TRX20260921001', productId: 'P002', productName: '演示-在投-信托', amount: 1350000, loanNo: 'YK20260921001', status: '已还款', batchId: 'RPB20260925001', createTime: '2026-09-21 15:30' },
    { id: 'RPI20260922003', sourceType: '兑息兑付', sourceId: 'DV20260919001', productId: 'P003', productName: '演示-在投-ABS', amount: 450000.55, loanNo: 'YK20260919001', status: '已还款', batchId: 'RPB20260925001', createTime: '2026-09-19 16:10', payPrincipal: 360500, payInterest: 90125, arrivalAmount: 450000.55, diffAmount: -624.45, diffRemark: '差额并入利息入账' }
];

// ===== 还款批次（一次合并发起对应一条批次；ERP流程③按批次回传） =====
// status: 还款中 / 已还款 / 已驳回
var REPAY_BATCHES = [
    { id: 'RPB20260928001', totalAmount: 500000, itemCount: 1, applicant: '李华', createTime: '2026-09-28 10:00', erpFlowId: 'ERP20260928001', status: '还款中',
      erpForm: { offsite: '是', paper: '否', history: '否', bizType: '自有资金还款', productType: '', project: '', purpose: '申购差额退回', remark: '', loanNo: 'YK20260915001', fromDeposit: '否', repayDate: '2026-09-28', repayTime: '10:00', principal: '500,000.00', interest: '0.00', payAccount: '招行上海分行营业部 1219****0001（募集资金专户）', receiveAccount: '农行上海分行 0341****6666（公司主账户）', attachmentCount: 0 },
      erpNodes: [
          { name: '提交申请', user: '李华', status: '已通过', time: '2026-09-28 10:00' },
          { name: '资金管理员审批', user: '王芳', status: '已通过', time: '2026-09-28 14:30' },
          { name: '财务负责人审批', user: '张强', status: '审批中', time: '' },
          { name: '出纳执行划款', user: '—', status: '待处理', time: '' }
      ] },
    { id: 'RPB20260920001', totalAmount: 860000, itemCount: 1, applicant: '李华', createTime: '2026-09-20 09:30', erpFlowId: 'ERP20260920001', status: '已还款',
      erpForm: { offsite: '是', paper: '否', history: '否', bizType: '产品回款划回', productType: '信托', project: '', purpose: '赎回回款划回公司主账户', remark: '', loanNo: 'YK20260918001', fromDeposit: '否', repayDate: '2026-09-20', repayTime: '09:30', principal: '860,000.00', interest: '0.00', payAccount: '招行上海分行营业部 1219****0001（募集资金专户）', receiveAccount: '农行上海分行 0341****6666（公司主账户）', attachmentCount: 1 },
      erpNodes: [
          { name: '提交申请', user: '李华', status: '已通过', time: '2026-09-20 09:30' },
          { name: '资金管理员审批', user: '王芳', status: '已通过', time: '2026-09-20 11:00' },
          { name: '财务负责人审批', user: '张强', status: '已通过', time: '2026-09-20 15:20' },
          { name: '出纳执行划款', user: '陈丽', status: '已通过', time: '2026-09-21 09:10' }
      ] },
    { id: 'RPB20260925001', totalAmount: 1920000.55, itemCount: 3, applicant: '李华', createTime: '2026-09-25 10:20', erpFlowId: 'ERP20260925001', status: '已还款',
      erpForm: { offsite: '是', paper: '否', history: '否', bizType: '自有资金还款', productType: '', project: '', purpose: '申购差额退回；赎回回款划回公司主账户；兑息兑付款划回公司主账户', loanNo: 'YK20260922001、YK20260921001、YK20260919001', fromDeposit: '否', repayDate: '2026-09-25', repayTime: '10:20', principal: '1,920,000.55', interest: '0.00', payAccount: '招行上海分行营业部 1219****0001（募集资金专户）', receiveAccount: '农行上海分行 0341****6666（公司主账户）', attachmentCount: 2 },
      erpNodes: [
          { name: '提交申请', user: '李华', status: '已通过', time: '2026-09-25 10:20' },
          { name: '资金管理员审批', user: '王芳', status: '已通过', time: '2026-09-25 14:00' },
          { name: '财务负责人审批', user: '张强', status: '已通过', time: '2026-09-26 09:40' },
          { name: '出纳执行划款', user: '陈丽', status: '已通过', time: '2026-09-26 11:15' }
      ] }
];

// ===== 生成待还款记录（交易/兑付流程完结时全局调用，进入待还款资金池） =====
// 兑息兑付记录金额=确认时的实际到账金额；extra 可挂载对账快照（勾选基数/应得合计/差额/差异原因）
function createRepayItem(sourceType, sourceId, productId, productName, amount, extra) {
    if (!amount || amount <= 0) return null;
    var now = new Date();
    var nowStr = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0') + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    var item = {
        id: 'RPI' + nowStr.slice(0, 10).replace(/-/g, '') + String(Math.floor(Math.random() * 900) + 100),
        sourceType: sourceType,
        sourceId: sourceId,
        productId: productId,
        productName: productName,
        amount: Math.round(amount * 1000000) / 1000000,
        loanNo: 'YK' + String(sourceId || '').replace(/^[A-Z]+/, ''),
        status: '待还款',
        batchId: '',
        createTime: nowStr
    };
    if (extra) { for (var k in extra) { if (extra[k] !== undefined && extra[k] !== null && extra[k] !== '') item[k] = extra[k]; } }
    REPAY_ITEMS.push(item);
    return item;
}

var FINANCES = [
    { id: 'FR20260517001', productId: 'P002', productName: '演示-在投-信托', changeType: '兑息兑付', changeDate: '2026-05-17', changeAmount: 500000, voucherStatus: '待确认', createMethod: '自动生成', source: '邮件解析', voucherId: 'VCH20260517001' },
    { id: 'FR20260517002', productId: 'P001', productName: '演示-在投-专户', changeType: '公允价值变更', changeDate: '2026-05-17', changeAmount: 300000, voucherStatus: '待确认', createMethod: '自动生成', source: '邮件解析', voucherId: 'VCH20260517002' },
    { id: 'FR20260516001', productId: 'P003', productName: '演示-在投-ABS', changeType: '申购', changeDate: '2026-05-16', changeAmount: 8000000, voucherStatus: '待确认', createMethod: '自动生成', source: '交易确认', voucherId: 'VCH20260517003' },
    { id: 'FR20260515001', productId: 'P003', productName: '演示-在投-ABS', changeType: '兑息兑付', changeDate: '2026-05-15', changeAmount: 120000, voucherStatus: '已确认', createMethod: '自动生成', source: '邮件解析', voucherId: 'VCH20260515001' },
    { id: 'FR20260510001', productId: 'P001', productName: '演示-在投-专户', changeType: '公允价值变更', changeDate: '2026-05-10', changeAmount: 450000, voucherStatus: '已确认', createMethod: '自动生成', source: '邮件解析', voucherId: 'VCH20260510001' },
    { id: 'FR20260505001', productId: 'P002', productName: '演示-在投-信托', changeType: '兑息兑付', changeDate: '2026-05-05', changeAmount: 200000, voucherStatus: '已推送NC', createMethod: '自动生成', source: '邮件解析', voucherId: 'VCH20260505001' },
    { id: 'FR20260430001', productId: 'P004', productName: '演示-在投-碳金融', changeType: '公允价值变更', changeDate: '2026-04-30', changeAmount: -380000, voucherStatus: '已推送NC', createMethod: '自动生成', source: '邮件解析', voucherId: 'VCH20260430001' },
    { id: 'FR20260425001', productId: 'P001', productName: '演示-在投-专户', changeType: '赎回', changeDate: '2026-04-25', changeAmount: 10000000, voucherStatus: '已推送NC', createMethod: '自动生成', source: '交易确认', voucherId: 'VCH20260425001' }
];

// 兑息兑付流程记录（财务上传材料/填表单发起→交易员在审批中心关联产品、填写兑付本金/兑付利息并勾选扣减批次→流程结束；确认后静默生成凭证+待还款资金池记录，界面不展示凭证/iBor推送环节）
// status: 待交易员确认 / 已完成 / 已驳回；发起时不关联产品（productId=''），交易员确认时关联产品并填写兑付本金/兑付利息金额
// source: 回单OCR / Excel导入；解析来源记录携带 receiptNo/payerName 或 bondCode/bondName 及到账金额信息
var DIVIDENDS = [
    { id: 'DV20260517001', productId: 'P002', productName: '演示-在投-信托', innerCode: 'XT20260420001', externalCode: '', initiator: '赵静', divDate: '2026-05-17', payPrincipal: 0, payInterest: 68000, remark: '5月利息兑付', status: '已完成', traderConfirmUser: '李华', traderConfirmTime: '2026-05-17 14:30', traderModified: false, traderRemark: '确认无误', financeConfirmUser: '', financeConfirmTime: '', voucherId: 'VCH20260517001', pushIborStatus: '已推送', pushIborTime: '2026-05-17 17:30', createTime: '2026-05-17 10:00', history: [{ user: '赵静', action: '发起兑息兑付', time: '2026-05-17 10:00', remark: '5月利息' }, { user: '李华', action: '交易员确认', time: '2026-05-17 14:30', remark: '确认无误' }] },
    { id: 'DV20260515001', productId: 'P003', productName: '演示-在投-ABS', innerCode: 'ABS20260519001', externalCode: '1101010901', initiator: '赵静', divDate: '2026-05-15', payPrincipal: 0, payInterest: 42000, remark: '5月利息', status: '已完成', traderConfirmUser: '李华', traderConfirmTime: '2026-05-15 11:00', traderModified: true, traderRemark: '兑付利息从38,000元调整为42,000元', financeConfirmUser: '', financeConfirmTime: '', voucherId: 'VCH20260515001', pushIborStatus: '已推送', pushIborTime: '2026-05-15 17:30', createTime: '2026-05-15 09:00', history: [{ user: '赵静', action: '发起兑息兑付', time: '2026-05-15 09:00', remark: '' }, { user: '李华', action: '交易员确认（已修改字段）', time: '2026-05-15 11:00', remark: '兑付利息从38,000元调整为42,000元' }] },
    { id: 'DV20260505001', productId: 'P003', productName: '演示-在投-ABS', innerCode: 'ABS20260519001', externalCode: '1101010901', initiator: '赵静', divDate: '2026-05-05', payPrincipal: 250000, payInterest: 65000, remark: '5月本息兑付', status: '已完成', traderConfirmUser: '李华', traderConfirmTime: '2026-05-05 10:30', traderModified: false, traderRemark: '确认', financeConfirmUser: '', financeConfirmTime: '', voucherId: 'VCH20260505001', pushIborStatus: '已推送', pushIborTime: '2026-05-05 17:30', createTime: '2026-05-05 09:00', arrivalAmount: 315000.13, diffAmount: 0.13, diffRemark: '差额并入利息入账', history: [{ user: '赵静', action: '发起兑息兑付', time: '2026-05-05 09:00', remark: '' }, { user: '李华', action: '交易员勾选持仓并确认', time: '2026-05-05 10:30', remark: '确认；兑付本金 250,000.00 元 + 兑付利息 65,000.00 元，实际到账 315,000.13 元，差额 0.13 元并入利息入账' }] },
    { id: 'DV20260803001', productId: '', productName: '', innerCode: '', externalCode: '', initiator: '赵静', divDate: '2026-08-03', payPrincipal: 0, payInterest: 0, remark: '8月利息兑付', status: '待交易员确认', traderConfirmUser: '', traderConfirmTime: '', traderModified: false, traderRemark: '', financeConfirmUser: '', financeConfirmTime: '', voucherId: '', pushIborStatus: '未推送', pushIborTime: '', createTime: '2026-08-03 10:00', source: '回单OCR', sourceFile: '工行电子回单0921-1192-6717-1100.png', receiptNo: '0921-1192-6717-1100', serialNo: '17130375', timestamp: '2026-09-24-09.49.10.441445', payerName: '民生通惠资产管理有限公司民生通惠领惠3号资产支持计划第3期托管专户', payerAccount: '86031110002513413', payerBank: '宁波银行股份有限公司北京分行', payeeName: '国元证券股份有限公司', payeeAccount: '1302010109027315879', payeeBank: '合肥四牌楼支行', bondCode: '', bondName: '', arrivalAmount: 453698.63, history: [{ user: '赵静', action: '财务解析录入并发起（回单OCR）', time: '2026-08-03 10:00', remark: '工行电子回单0921-1192-6717-1100.png' }] },
    { id: 'DV20260918001', productId: '', productName: '', innerCode: '', externalCode: '', initiator: '赵静', divDate: '2026-09-17', payPrincipal: 0, payInterest: 0, remark: '', status: '待交易员确认', traderConfirmUser: '', traderConfirmTime: '', traderModified: false, traderRemark: '', financeConfirmUser: '', financeConfirmTime: '', voucherId: '', pushIborStatus: '未推送', pushIborTime: '', createTime: '2026-09-18 09:20', source: 'Excel导入', sourceFile: '财务系统兑息导出_20260917.xlsx', receiptNo: '', payerName: '', bondCode: '500847', bondName: '蔚能绿创2026-1优先A2(SZ)', arrivalAmount: 76273.96, history: [{ user: '赵静', action: '财务解析录入并发起（Excel导入）', time: '2026-09-18 09:20', remark: '财务系统兑息导出_20260917.xlsx' }] },
    { id: 'DV20260802001', productId: 'P003', productName: '演示-在投-ABS', innerCode: 'ABS20260519001', externalCode: '1101010901', initiator: '赵静', divDate: '2026-08-02', payPrincipal: 1750000, payInterest: 46800, remark: '8月部分本息兑付', status: '已完成', traderConfirmUser: '李华', traderConfirmTime: '2026-08-02 14:00', traderModified: true, traderRemark: '兑付本金调整为1,750,000元', financeConfirmUser: '', financeConfirmTime: '', voucherId: 'VCH20260802001', pushIborStatus: '未推送', pushIborTime: '', createTime: '2026-08-02 09:30', history: [{ user: '赵静', action: '发起兑息兑付', time: '2026-08-02 09:30', remark: '' }, { user: '李华', action: '交易员确认（已修改字段）', time: '2026-08-02 14:00', remark: '兑付本金调整为1,750,000元' }] },
    { id: 'DV20260919001', productId: 'P003', productName: '演示-在投-ABS', innerCode: 'ABS20260519001', externalCode: '1101010901', initiator: '赵静', divDate: '2026-09-19', payPrincipal: 360500, payInterest: 90125, remark: '9月本息兑付', status: '已完成', traderConfirmUser: '李华', traderConfirmTime: '2026-09-19 16:10', traderModified: true, traderRemark: '勾选2个批次，托管行部分兑付', financeConfirmUser: '', financeConfirmTime: '', voucherId: 'VCH20260919001', pushIborStatus: '未推送', pushIborTime: '', createTime: '2026-09-19 09:10', arrivalAmount: 450000.55, diffAmount: -624.45, diffRemark: '差额并入利息入账', history: [{ user: '赵静', action: '发起兑息兑付', time: '2026-09-19 09:10', remark: '9月本息' }, { user: '李华', action: '交易员勾选持仓并确认', time: '2026-09-19 16:10', remark: '勾选2个批次，托管行部分兑付；兑付本金 360,500.00 元 + 兑付利息 90,125.00 元，实际到账 450,000.55 元，差额 -624.45 元并入利息入账' }] },
    { id: 'DV20260728001', productId: 'P003', productName: '演示-在投-ABS', innerCode: 'ABS20260519001', externalCode: '1101010901', initiator: '赵静', divDate: '2026-07-28', payPrincipal: 341250, payInterest: 0, remark: 'ABS本金兑付', status: '已驳回', traderConfirmUser: '李华', traderConfirmTime: '2026-07-28 11:00', traderModified: false, traderRemark: '', financeConfirmUser: '', financeConfirmTime: '', voucherId: '', pushIborStatus: '未推送', pushIborTime: '', createTime: '2026-07-28 09:00', history: [{ user: '赵静', action: '发起兑息兑付', time: '2026-07-28 09:00', remark: '' }, { user: '李华', action: '交易员驳回', time: '2026-07-28 11:00', remark: '该产品未到兑付日，请确认后再发起' }] },
    // 演示用：结构化母子产品兑息兑付待交易员确认（财务发起，交易员关联 ABS 优先A级）
    { id: 'DV20260920001', productId: '', productName: '', innerCode: '', externalCode: '', initiator: '赵静', divDate: '2026-09-20', payPrincipal: 0, payInterest: 0, remark: 'ABS优先A级9月利息兑付（母子产品示例）', subject: 'ABS优先A级9月利息兑付', status: '待交易员确认', traderConfirmUser: '', traderConfirmTime: '', traderModified: false, traderRemark: '', financeConfirmUser: '', financeConfirmTime: '', voucherId: '', pushIborStatus: '未推送', pushIborTime: '', createTime: '2026-09-20 09:30', source: 'Excel导入', sourceFile: 'ABS优先A级兑息导出_20260920.xlsx', receiptNo: '', payerName: '', bondCode: '', bondName: '演示-景明普惠金融2号资产支持计划优先A级', arrivalAmount: 320000, history: [{ user: '赵静', action: '财务解析录入并发起（Excel导入）', time: '2026-09-20 09:30', remark: 'ABS优先A级兑息导出_20260920.xlsx' }] }
];

// ===== 持仓变动流水 =====
var HOLD_LOGS = [
    { id: 'HL001', productId: 'P001', time: '2026-03-10 17:00', sourceType: '买入', sourceId: 'TRX20260310001', field: '持仓金额', before: '0元', after: '1,000万' },
    { id: 'HL002', productId: 'P001', time: '2026-04-25 16:00', sourceType: '买入', sourceId: 'TRX20260425002', field: '持仓金额', before: '1,000万', after: '2,500万' },
    { id: 'HL003', productId: 'P001', time: '2026-05-08 15:30', sourceType: '赎回', sourceId: 'TRX20260508001', field: '持仓金额', before: '2,500万', after: '1,500万（按金额扣减）' },
    { id: 'HL004', productId: 'P002', time: '2026-04-20 16:00', sourceType: '买入', sourceId: 'TRX20260420001', field: '持仓金额', before: '0元', after: '800万' },
    { id: 'HL005', productId: 'P002', time: '2026-06-05 11:00', sourceType: '赎回', sourceId: 'TRX20260602001', field: '持仓金额', before: '800万', after: '600万（按金额扣减）' },
    { id: 'HL006', productId: 'P003', time: '2025-09-10 16:00', sourceType: '买入', sourceId: 'TRX20250910001', field: '持仓金额', before: '0元', after: '1,000万' },
    { id: 'HL007', productId: 'P003', time: '2026-05-05 10:30', sourceType: '兑付', sourceId: 'DV20260505001', field: '持仓金额', before: '1,000万', after: '975万（兑付本金冲减250,000元）' },
    { id: 'HL008', productId: 'P003', time: '2026-08-02 14:00', sourceType: '兑付', sourceId: 'DV20260802001', field: '持仓金额', before: '975万', after: '800万（兑付本金冲减1,750,000元）' },
    { id: 'HL010', productId: 'P003', time: '2026-09-19 16:10', sourceType: '兑付', sourceId: 'DV20260919001', field: '持仓金额', before: '800万', after: '763.95万（兑付本金按批次分摊冲减360,500元）' },
    { id: 'HL009', productId: 'P004', time: '2026-03-15 16:00', sourceType: '买入', sourceId: 'TRX20260315001', field: '持仓金额', before: '0元', after: '500万' }
];

// ===== 持仓联动函数 =====
// 追加持仓变动流水
function addHoldLog(productId, sourceType, sourceId, field, before, after) {
    var now = new Date();
    var ts = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0') + ' ' + String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    HOLD_LOGS.unshift({
        id: 'HL' + Date.now(),
        productId: productId,
        time: ts,
        sourceType: sourceType,
        sourceId: sourceId,
        field: field,
        before: before,
        after: after
    });
}

function _fmtWan(v) { return (v / 10000).toLocaleString('zh-CN', { maximumFractionDigits: 4 }) + '万'; }

// 买入完结：增仓 + 累计申购 + 流水（持仓统一按金额）
function applyBuyHolding(prod, amount, sourceId) {
    if (!prod) return false;
    var source = TRADES.find(function(t) { return t.id === sourceId; });
    if ((source && source.holdingApplied) || HOLD_LOGS.some(function(l) { return l.productId === prod.id && l.sourceId === sourceId && l.sourceType === '买入'; })) return false;
    var beforeAmt = prod.holdAmount || 0;
    prod.holdAmount = beforeAmt + (amount || 0);
    prod.totalSubscribed = (prod.totalSubscribed || 0) + (amount || 0);
    if (prod.status === '已退出' || prod.status === '无计划') prod.status = '在投';
    addHoldLog(prod.id, '买入', sourceId, '持仓金额',
        _fmtWan(beforeAmt),
        _fmtWan(prod.holdAmount));
    if (source) source.holdingApplied = true;
    return true;
}

// 赎回完结：按金额扣减持仓 + 累计赎回 + 流水 + 已退出判定（OMS 只记金额台账，成本结转归 IBOR）
function applyRedeemHolding(prod, amount, sourceId) {
    if (!prod) return false;
    var source = TRADES.find(function(t) { return t.id === sourceId; });
    if ((source && source.holdingApplied) || HOLD_LOGS.some(function(l) { return l.productId === prod.id && l.sourceId === sourceId && l.sourceType === '赎回'; })) return false;
    var beforeAmt = prod.holdAmount || 0;
    prod.holdAmount = Math.max(0, Math.round((beforeAmt - (amount || 0)) * 100) / 100);
    prod.totalRedeemed = (prod.totalRedeemed || 0) + (amount || 0);
    addHoldLog(prod.id, '赎回', sourceId, '持仓金额',
        _fmtWan(beforeAmt),
        _fmtWan(prod.holdAmount) + '（按金额扣减，成本结转由IBOR完成）');
    if (source) source.holdingApplied = true;
    checkProductExit(prod);
    return true;
}

// 兑付确认：按兑付本金金额冲减持仓 + 利息记累计（本金+利息=到账金额，由调用方校验后传入）
function applyDividendHolding(prod, principalAmount, interestAmount, sourceId) {
    if (!prod) return 0;
    var source = DIVIDENDS.find(function(d) { return d.id === sourceId; });
    if (source && source.holdingApplied) return 0;
    principalAmount = principalAmount || 0;
    prod.totalPrincipal = (prod.totalPrincipal || 0) + principalAmount;
    prod.totalInterest = (prod.totalInterest || 0) + (interestAmount || 0);
    if (principalAmount > 0) {
        var beforeAmt = prod.holdAmount || 0;
        prod.holdAmount = Math.max(0, Math.round((beforeAmt - principalAmount) * 100) / 100);
        addHoldLog(prod.id, '兑付', sourceId, '持仓金额',
            _fmtWan(beforeAmt),
            _fmtWan(prod.holdAmount) + '（兑付本金冲减' + principalAmount.toLocaleString('zh-CN', { maximumFractionDigits: 2 }) + '元）');
        checkProductExit(prod);
    }
    if (source) source.holdingApplied = true;
    return principalAmount;
}

// 释放计划总额度及对应子档已用额度；交易赎回优先按原交易关联的计划处理
function releasePlanQuota(productId, amount, planId) {
    var plan = planId
        ? PLANS.find(function(pl) { return pl.id === planId; })
        : PLANS.find(function(pl) { return (pl.products || []).indexOf(productId) >= 0 && pl.status === '已通过'; });
    if (plan) {
        plan.usedAmount = Math.max(0, (plan.usedAmount || 0) - (amount || 0));
        var detail = getPlanProductDetail(plan, productId);
        if (detail) detail.usedAmount = Math.max(0, (detail.usedAmount || 0) - (amount || 0));
    }
    return plan;
}

// 已退出判定：持仓=0 且无在途交易 → 已退出
function checkProductExit(prod) {
    if (!prod) return;
    var noHold = (prod.holdAmount || 0) <= 0;
    if (!noHold) return;
    var OPEN_STATUS = ['未提交', '待审批', '交易审批中', '交易执行中', '待交易员补充信息', '投资经理审批中', '风控审批中', '部门经理审批中'];
    var hasOpen = TRADES.some(function (t) { return t.productId === prod.id && OPEN_STATUS.indexOf(t.status) >= 0; });
    if (!hasOpen && prod.status === '在投') {
        prod.status = '已退出';
        addHoldLog(prod.id, '系统', '-', '投资状态', '在投', '已退出（持仓已清零且无在途交易）');
    }
}

var VOUCHERS = [
    { id: 'VCH20260517001', summary: '演示-在投-信托兑息兑付', debitAccount: '1122-应收利息', creditAccount: '6001-投资收益', amount: 500000, maker: '系统', makeTime: '2026-05-17 17:30' },
    { id: 'VCH20260517002', summary: '演示-在投-专户公允价值变动', debitAccount: '1101-交易性金融资产', creditAccount: '6101-公允价值变动损益', amount: 300000, maker: '系统', makeTime: '2026-05-17 17:30' },
    { id: 'VCH20260515001', summary: '演示-在投-ABS兑息兑付', debitAccount: '1122-应收利息', creditAccount: '6001-投资收益', amount: 120000, maker: '系统', makeTime: '2026-05-15 17:30' },
    { id: 'VCH20260510001', summary: '演示-在投-专户公允价值变动', debitAccount: '1101-交易性金融资产', creditAccount: '6101-公允价值变动损益', amount: 450000, maker: '系统', makeTime: '2026-05-10 17:30' },
    { id: 'VCH20260505001', summary: '演示-在投-ABS本息兑付', debitAccount: '1122-应收利息', creditAccount: '6001-投资收益', amount: 200000, maker: '系统', makeTime: '2026-05-05 17:30' },
    { id: 'VCH20260430001', summary: '演示-在投-碳金融公允价值变动', debitAccount: '6101-公允价值变动损益', creditAccount: '1101-交易性金融资产', amount: 380000, maker: '系统', makeTime: '2026-04-30 17:30' },
    { id: 'VCH20260425001', summary: '演示-在投-专户赎回', debitAccount: '1002-银行存款', creditAccount: '1101-交易性金融资产', amount: 10000000, maker: '系统', makeTime: '2026-04-25 17:30' },
    { id: 'VCH20260517003', summary: '演示-在投-ABS申购', debitAccount: '1101-交易性金融资产', creditAccount: '1002-银行存款', amount: 8000000, maker: '系统', makeTime: '2026-05-17 17:30' }
];

var CONTRACTS = [
    { id: 'CT20260310001', tradeId: 'TRX20260310001', productId: 'P001', productName: '演示-在投-专户', counterpartyId: 'CP002', counterpartyName: '第一创业', manager: '', type: '专户资管合同', amount: 10000000, signDate: '2026-03-10', expireDate: '', initFile: '演示-在投-专户合同_初始.pdf', sealFile: '演示-在投-专户合同_用印版.pdf', version: '用印版本', status: '已推送', remark: '' },
    { id: 'CT20260310002', tradeId: 'TRX20260310001', productId: 'P001', productName: '演示-在投-专户', counterpartyId: 'CP001', counterpartyName: '国泰君安', manager: '', type: '托管合同', amount: 10000000, signDate: '2026-03-12', expireDate: '', initFile: '演示-在投-专户托管合同_初始.pdf', sealFile: '', version: '初始版本', status: '待上传用印', remark: '托管人合同' }
];

var NAV_HISTORY = {
    'P001': [
        {date:'2026-05-17',nav:1.0234,accNav:1.1234,dailyReturn:0.12},
        {date:'2026-05-16',nav:1.0222,accNav:1.1222,dailyReturn:-0.05},
        {date:'2026-05-15',nav:1.0228,accNav:1.1228,dailyReturn:0.08},
        {date:'2026-05-14',nav:1.0220,accNav:1.1220,dailyReturn:0.03},
        {date:'2026-05-13',nav:1.0217,accNav:1.1217,dailyReturn:-0.02},
        {date:'2026-05-12',nav:1.0219,accNav:1.1219,dailyReturn:0.15},
        {date:'2026-05-11',nav:1.0204,accNav:1.1204,dailyReturn:0.06}
    ]
};

function formatMoney(n) {
    if (n >= 100000000) return (n / 100000000).toFixed(2) + '亿';
    if (n >= 10000) return (n / 10000).toFixed(0) + '万';
    return n.toLocaleString();
}

function formatMoneyFull(n) {
    return '¥' + n.toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
}

function formatShares(n) {
    if (n === null || n === undefined || n === '') return '-';
    return Number(n).toLocaleString('zh-CN', {minimumFractionDigits: 2, maximumFractionDigits: 2}) + ' 万份';
}

function getStatusClass(status) {
    var map = {
        '未提交': 'status-pending', '待提交': 'status-pending', '审批中': 'status-processing', '已通过': 'status-approved', '已完结': 'status-completed',
        '草稿': 'status-pending', '待审批': 'status-processing', '已驳回': 'status-rejected', '已终止': 'status-frozen',
        '待投': 'status-pending', '在投': 'status-investing', '无计划': 'status-pending', '完结': 'status-completed', '禁用': 'status-frozen', '已到期': 'status-rejected',
        '在池': 'status-approved', '已入池': 'status-approved', '变更审批中': 'status-processing',
        '待确认': 'status-pending', '已确认': 'status-confirmed', '已推送NC': 'status-pushed',
        '已成交': 'status-approved', '待执行': 'status-processing', '执行中': 'status-processing', '已撤回': 'status-frozen',
        '买入': 'status-investing', '买入(开仓)': 'status-investing', '赎回': 'status-rejected',
        '待上传用印': 'status-pending', '待推送': 'status-processing', '已推送': 'status-pushed', '已签署': 'status-approved',
        '初始版本': 'status-pending', '用印版本': 'status-confirmed',
        '待生成': 'status-pending', '已生成': 'status-processing', '已审核': 'status-confirmed',
        '交易审批中': 'status-processing', '交易执行中': 'status-processing', '待交易员补充信息': 'status-processing'
    };
    return map[status] || 'status-pending';
}

function getChangeTypeClass(type) {
    var map = {'兑息兑付': 'type-dividend', '公允价值变更': 'type-fairvalue', '申购': 'type-plan-notice', '赎回': 'type-redeem', '内部往来': 'type-plan-notice'};
    return map[type] || 'type-plan-notice';
}

var NOTIFICATIONS = [
    { id: 'N005', type: '审批通知', level: 'normal', title: '新审批事项', content: '投资计划书ABS专项投资计划待审批', object: 'TP20260515001', page: 'approval.html', read: false, time: '1小时前' },
    { id: 'N009', type: '审批通知', level: 'normal', title: '新审批事项', content: '产品交易 演示-在投-信托-买入 待风控审批', object: 'TRX20260516001', page: 'approval.html', read: false, time: '30分钟前' },
    { id: 'N010', type: '审批通知', level: 'normal', title: '新审批事项', content: '兑息兑付 ¥453,698.63（回单OCR）待交易员关联产品并确认', object: 'DV20260803001', page: 'approval.html', read: false, time: '10分钟前' },
    { id: 'N006', type: '审批结果', level: 'normal', title: '审批已处理', content: '2026年Q1演示-在投-专户投资计划已通过', object: 'TP20260301001', page: 'approval.html', read: true, time: '昨天' }
];

function getNotifications() {
    return NOTIFICATIONS;
}

function getUnreadCount() {
    return NOTIFICATIONS.filter(function(n) { return !n.read; }).length;
}

var navConfig = MENU_CONFIG;

document.getElementById('login-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    var user = document.getElementById('username').value.trim();
    if (!user) { alert('请输入账号'); return; }
    var pwd = document.getElementById('password').value;
    if (!pwd) { alert('请输入登录密码'); return; }
    if (user !== 'oms' || pwd !== 'oms') { alert('账号或密码错误，请重新输入'); document.getElementById('password').value = ''; return; }
    sessionStorage.setItem('oms_role', 'demo');
    window.location.href = 'product.html';
});

function buildSidebar(activeHref) {
    var roleKey = getCurrentRoleKey();
    var html = '<div class="sidebar-brand"><div class="brand-icon">O</div><div class="brand-text">委外投资业务<br>一体化订单管理平台</div></div>';
    html += '<div class="sidebar-nav">';
    MENU_CONFIG.forEach(function(item) {
        if (item.roles.indexOf(roleKey) === -1) return;
        if (item.children && item.children.length > 0) {
            // 二级菜单：父级 + 子页面（子项激活时父级半高亮）
            var childActive = item.children.some(function(c) { return c.href === activeHref; });
            html += '<div class="nav-group">';
            html += '<div class="nav-item nav-group-title' + (childActive ? ' group-active' : '') + '"><span class="nav-icon">' + item.icon + '</span><span class="nav-label">' + item.label + '</span></div>';
            html += '<div class="nav-submenu">';
            item.children.forEach(function(c) {
                if (c.roles && c.roles.indexOf(roleKey) === -1) return;
                var ccls = c.href === activeHref ? ' active' : '';
                html += '<a href="' + c.href + '" class="nav-item nav-sub-item' + ccls + '"><span class="nav-label">' + c.label + '</span></a>';
            });
            html += '</div></div>';
        } else {
            var cls = item.href === activeHref ? ' active' : '';
            html += '<a href="' + item.href + '" class="nav-item' + cls + '"><span class="nav-icon">' + item.icon + '</span><span class="nav-label">' + item.label + '</span></a>';
        }
    });
    html += '</div>';
    html += '<div class="sidebar-footer"><a href="login.html" class="nav-item"><span class="nav-icon">🚪</span><span class="nav-label">退出登录</span></a></div>';
    return html;
}

function buildTopbar(breadcrumb, userName) {
    userName = userName || getCurrentRole().label;
    var notifications = getNotifications();
    var unread = getUnreadCount();
    var html = '<div class="topbar-breadcrumb"><span>' + breadcrumb + '</span></div>';
    html += '<div class="topbar-spacer"></div>';
    html += '<div class="topbar-right">';
    html += '<div class="topbar-time" id="currentTime"></div>';
    html += '<div class="notification-wrapper" onclick="toggleNotification(event)">';
    html += '<span class="notification-icon">🔔' + (unread > 0 ? '<span class="notification-badge">' + unread + '</span>' : '') + '</span>';
    html += '<div class="notification-dropdown" id="notifDropdown">';
    html += '<div class="notification-dropdown-header">通知中心<span style="float:right;cursor:pointer;color:var(--primary);font-size:11px;" onclick="markAllRead(event)">全部已读</span></div>';
    html += '<div class="notif-filter-bar" style="padding:6px 12px;display:flex;gap:6px;border-bottom:1px solid var(--border-light);">';
    html += '<span class="notif-filter-tag active" onclick="filterNotifs(event,\'all\')" style="cursor:pointer;font-size:11px;padding:2px 6px;border-radius:3px;">全部</span>';
    html += '<span class="notif-filter-tag" onclick="filterNotifs(event,\'emergency\')" style="cursor:pointer;font-size:11px;padding:2px 6px;border-radius:3px;">🔴紧急</span>';
    html += '<span class="notif-filter-tag" onclick="filterNotifs(event,\'warning\')" style="cursor:pointer;font-size:11px;padding:2px 6px;border-radius:3px;">🟡警告</span>';
    html += '<span class="notif-filter-tag" onclick="filterNotifs(event,\'normal\')" style="cursor:pointer;font-size:11px;padding:2px 6px;border-radius:3px;">🟢正常</span>';
    html += '</div>';
    notifications.slice(0, 20).forEach(function(n) {
        var bg = n.read ? '' : 'background:var(--info-bg);';
        var fw = n.read ? '' : 'font-weight:600;';
        var icon = n.level === 'emergency' ? '🔴' : n.level === 'warning' ? '🟡' : '🟢';
        html += '<div class="notification-item" data-level="' + n.level + '" style="' + bg + fw + '" onclick="handleDropdownNotifClick(\'' + n.id + '\')">';
        html += '<div class="noti-type">' + icon + ' ' + n.title + ' <span style="color:var(--text-muted);float:right;font-weight:normal;">' + n.time + '</span></div>';
        html += '<div class="noti-text">' + n.content + '</div>';
        html += '</div>';
    });
    html += '<div class="notification-footer"><a href="profile.html#notification">查看全部 →</a></div>';
    html += '</div></div>';
    html += '<a href="profile.html" class="topbar-user" title="个人中心"><div class="user-avatar">' + userName.charAt(0) + '</div><span>' + userName + '</span></a>';
    html += '<a href="login.html" class="logout-btn">退出</a>';
    html += '</div>';
    return html;
}

function initLayout(activeHref, breadcrumb, userName) {
    var appLayout = document.querySelector('.app-layout');
    if (!appLayout) return;
    var sidebar = appLayout.querySelector('.sidebar');
    var topbar = appLayout.querySelector('.topbar');
    if (sidebar) sidebar.innerHTML = buildSidebar(activeHref);
    if (topbar) topbar.innerHTML = buildTopbar(breadcrumb, userName);
    updateTime();
    setInterval(updateTime, 1000);
}

function updateTime() {
    var now = new Date();
    var str = now.getFullYear() + '-' + String(now.getMonth()+1).padStart(2,'0') + '-' + String(now.getDate()).padStart(2,'0') + ' ' + String(now.getHours()).padStart(2,'0') + ':' + String(now.getMinutes()).padStart(2,'0') + ':' + String(now.getSeconds()).padStart(2,'0');
    var el = document.getElementById('currentTime');
    if (el) el.textContent = str;
}

function initNotification() {
    document.addEventListener('click', function(event) {
        var dd = document.getElementById('notifDropdown');
        if (dd && !dd.contains(event.target) && !event.target.closest('.notification-wrapper')) {
            dd.classList.remove('show');
        }
    });
}

// 右上角下拉面板点击：审批类通知跳转审批中心并自动打开弹窗，其他通知正常跳转
function handleDropdownNotifClick(id) {
    var n = NOTIFICATIONS.find(function(x) { return x.id === id; });
    if (!n) return;
    n.read = true;
    var url = n.page || 'profile.html';
    // 审批类通知（page指向approval.html且有关联对象）追加openApproval参数，目标页自动打开审批详情弹窗
    if (n.object && url.indexOf('approval.html') >= 0) {
        url += (url.indexOf('?') >= 0 ? '&' : '?') + 'openApproval=' + encodeURIComponent(n.object);
    }
    location.href = url;
}

function toggleNotification(event) {
    event.stopPropagation();
    var dd = document.getElementById('notifDropdown');
    if (dd) dd.classList.toggle('show');
}

function markAllRead(event) {
    event.stopPropagation();
    NOTIFICATIONS.forEach(function(n) { n.read = true; });
    var badge = document.querySelector('.notification-badge');
    if (badge) badge.style.display = 'none';
    var dropdown = document.getElementById('notifDropdown');
    if (dropdown) {
        dropdown.querySelectorAll('.notification-item').forEach(function(el) {
            el.style.background = '';
            el.style.fontWeight = '';
        });
    }
}

function filterNotifs(event, level) {
    event.stopPropagation();
    document.querySelectorAll('.notif-filter-tag').forEach(function(t) { t.classList.remove('active'); });
    event.target.classList.add('active');
    document.querySelectorAll('#notifDropdown .notification-item').forEach(function(el) {
        var lv = el.getAttribute('data-level');
        el.style.display = (level === 'all' || lv === level) ? '' : 'none';
    });
}

// ==================== 弹窗拖拽功能 ====================
(function() {
    var dragModal = null;
    var startX = 0, startY = 0;
    var offsetX = 0, offsetY = 0;
    var isDragging = false;

    function onMouseDown(e) {
        var header = e.target.closest('.modal-header');
        if (!header) return;
        var btn = e.target.closest('.btn, button, a, input, select, textarea');
        if (btn) return;
        var content = header.closest('.modal-content');
        var modal = header.closest('.modal');
        if (!content || !modal) return;
        if (content.style.position !== 'fixed') {
            content.style.position = 'fixed';
            var rect = content.getBoundingClientRect();
            content.style.left = rect.left + 'px';
            content.style.top = rect.top + 'px';
            content.style.transform = 'none';
            content.style.margin = '0';
        }
        isDragging = true;
        dragModal = content;
        startX = e.clientX;
        startY = e.clientY;
        offsetX = parseInt(content.style.left || 0);
        offsetY = parseInt(content.style.top || 0);
        content.classList.add('dragging');
        e.preventDefault();
    }

    function onMouseMove(e) {
        if (!isDragging || !dragModal) return;
        var dx = e.clientX - startX;
        var dy = e.clientY - startY;
        var newLeft = offsetX + dx;
        var newTop = offsetY + dy;
        var vw = window.innerWidth;
        var vh = window.innerHeight;
        var w = dragModal.offsetWidth;
        var h = dragModal.offsetHeight;
        newLeft = Math.max(-w / 2 + 20, Math.min(vw - w / 2 - 20, newLeft));
        newTop = Math.max(0, Math.min(vh - 60, newTop));
        dragModal.style.left = newLeft + 'px';
        dragModal.style.top = newTop + 'px';
    }

    function onMouseUp() {
        if (dragModal) dragModal.classList.remove('dragging');
        isDragging = false;
        dragModal = null;
    }

    function resetModalPosition(e) {
        if (!e.target.classList.contains('modal')) return;
        var content = e.target.querySelector('.modal-content');
        if (content && content.style.position === 'fixed') {
            content.style.position = 'relative';
            content.style.left = '';
            content.style.top = '';
            content.style.transform = '';
            content.style.margin = '';
            content.classList.remove('dragging');
        }
    }

    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    document.addEventListener('click', resetModalPosition, true);
})();

// ==================== 申购 ERP 表单（两个交易入口共用） ====================
var SUBSCRIBE_ERP_YES_NO = ['是', '否'];
var SUBSCRIBE_ERP_PAY_ACCOUNTS = [
    '招行上海分行营业部 1219****0001（募集资金专户）',
    '工行上海分行 6222****0888（自有资金户）'
];
var SUBSCRIBE_ERP_RECEIVE_ACCOUNTS = [
    '中信证券资产管理有限公司 6228****3003',
    '华泰证券资产管理有限公司 6217****2002',
    '国泰君安证券股份有限公司 6228****1001'
];
var SUBSCRIBE_ERP_FIELD_GROUPS = [
    {
        key: 'payment', tradeKey: 'erpPaymentForm', title: '步骤1：资金划拨（用款）', tag: 'OMS三级审批通过后自动发起',
        fields: [
            { key: 'ftpApplicable', label: '是否适用FTP计价', type: 'select', options: SUBSCRIBE_ERP_YES_NO, required: true, default: '是' },
            { key: 'ftpType', label: 'FTP计价类型', type: 'select', options: ['固定FTP计价', '浮动FTP计价'], required: true, default: '固定FTP计价' },
            { key: 'businessType', label: '业务类型', type: 'select', options: ['创新金融业务', '对外投资', '其他'], required: true, default: '创新金融业务' },
            { key: 'isPaperSign', label: '是否纸签', type: 'select', options: SUBSCRIBE_ERP_YES_NO, required: true, default: '否' },
            { key: 'productType', label: '产品类型', type: 'select', options: ['专户资管', '信托', 'ABS(中保登)', '碳金融'], default: function(ctx) {
                var at = ctx.product.assetType || '';
                if (at.indexOf('专户') >= 0) return '专户资管';
                if (at.indexOf('信托') >= 0) return '信托';
                if (at.indexOf('ABS') >= 0 || at.indexOf('结构化') >= 0) return 'ABS(中保登)';
                return '碳金融';
            } },
            { key: 'project', label: '项目', type: 'select', options: ['创新金融FOF项目', '固收增强项目', '现金管理项目'], default: '创新金融FOF项目' },
            { key: 'isFromDeposit', label: '用款资金是否来源于上存提取资金', type: 'select', options: SUBSCRIBE_ERP_YES_NO, required: true, default: '否' },
            { key: 'fundPurpose', label: '资金用途', required: true, full: true, default: function(ctx) { return (ctx.product.shortName || '产品') + '申购款'; } },
            { key: 'remark', label: '备注', type: 'textarea', full: true, default: function(ctx) { return (ctx.product.shortName || '产品') + '申购'; } },
            { key: 'attachments', label: '附件', type: 'file', full: true },
            { key: 'isHistoryData', label: '是否历史数据补录（暂）', type: 'select', options: SUBSCRIBE_ERP_YES_NO, required: true, default: '否' },
            { key: 'bankDepositDays', label: '银行间-存款期限（天）' },
            { key: 'bankDepositRate', label: '银行间-存款利率（%）' },
            { key: 'reservationNo', label: '划拨-预约单号', type: 'select', options: ['YY20261027001', 'YY20261027002'] },
            { key: 'transferDate', label: '划拨日期', type: 'date', required: true, default: function(ctx) { return ctx.today; } },
            { key: 'transferTime', label: '划拨时间', type: 'time', required: true, default: '10:00' },
            { key: 'plannedRepayDate', label: '计划还款日期', type: 'date', required: true, default: function(ctx) { return ctx.nextYear; } },
            { key: 'plannedRepayTime', label: '计划还款时间', type: 'time', required: true, default: '10:00' },
            { key: 'transferAmountPrincipal', label: '划拨金额（本金）', type: 'number', required: true, positive: true, amountLink: true, default: function(ctx) { return ctx.amount; } },
            { key: 'transferAmountInterest', label: '划拨金额（利息）', type: 'number', required: true, default: '0' },
            { key: 'repayPrincipal', label: '归还融资（本金）', type: 'number', required: true, default: '0' },
            { key: 'repayInterest', label: '归还融资（利息）', type: 'number', required: true, default: '0' },
            { key: 'paymentAccount', label: '付款账号', type: 'select', options: SUBSCRIBE_ERP_PAY_ACCOUNTS, required: true, default: SUBSCRIBE_ERP_PAY_ACCOUNTS[0] },
            { key: 'receiveAccount', label: '收款账号', type: 'select', options: SUBSCRIBE_ERP_RECEIVE_ACCOUNTS, required: true, default: SUBSCRIBE_ERP_RECEIVE_ACCOUNTS[0] },
            { key: 'isClearing', label: '是否清盘', type: 'select', options: SUBSCRIBE_ERP_YES_NO, required: true, default: '否' },
            { key: 'priority', label: '产品优先级', type: 'checkbox', options: ['优先级', '次优先级'], full: true, default: function(ctx) { return ctx.priority || '优先级'; } },
            { key: 'cpCnaps', label: '对手方银行大额支付号', default: function(ctx) { return ctx.cpCnaps || '123456789012'; } }
        ]
    },
    {
        key: 'innovation', tradeKey: 'erpInnovationForm', title: '步骤2：创新金融-资金划拨申请', tag: '步骤1完成后自动发起',
        fields: [
            { key: 'transferBusinessType', label: '划款业务类型', type: 'select', options: ['对外投资', '衍生品保证金', '其他'], required: true, default: '对外投资' },
            { key: 'paymentPurpose', label: '付款用途', required: true, full: true, default: function(ctx) { return (ctx.product.shortName || '产品') + '申购款'; } },
            { key: 'usePeriodDays', label: '用款期限（天）', type: 'number', step: '1', required: true, default: '365' },
            { key: 'interestRate', label: '利率（%）', type: 'number', step: '0.0001', required: true, default: '3.5' },
            { key: 'paymentAmount', label: '付款金额', type: 'number', required: true, positive: true, amountLink: true, default: function(ctx) { return ctx.amount; } },
            { key: 'remark', label: '备注', type: 'textarea', full: true },
            { key: 'attachments', label: '附件', type: 'file', full: true },
            { key: 'paymentAccount', label: '划款账户', type: 'select', options: SUBSCRIBE_ERP_PAY_ACCOUNTS, required: true, default: SUBSCRIBE_ERP_PAY_ACCOUNTS[0] },
            { key: 'receiveAccount', label: '收款单位账户', type: 'select', options: SUBSCRIBE_ERP_RECEIVE_ACCOUNTS, required: true, default: SUBSCRIBE_ERP_RECEIVE_ACCOUNTS[0] }
        ]
    }
];

function _subscribeErpEscape(value) {
    return String(value === undefined || value === null ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function _subscribeErpDate(offsetDays, baseDate) {
    var d = baseDate ? new Date(baseDate + 'T00:00:00') : new Date();
    d.setDate(d.getDate() + (offsetDays || 0));
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function _subscribeErpContext(product, amount, sourceTrade) {
    var baseDate = sourceTrade && /^\d{4}-\d{2}-\d{2}/.test(sourceTrade.createTime || '') ? sourceTrade.createTime.slice(0, 10) : '';
    return {
        product: product || {},
        amount: Number(amount) > 0 ? Math.round(Number(amount) * 100) / 100 : '',
        today: _subscribeErpDate(0, baseDate),
        nextYear: _subscribeErpDate(365, baseDate),
        priority: sourceTrade ? sourceTrade.priority : '',
        cpCnaps: sourceTrade ? (sourceTrade.cpCnaps || sourceTrade.tradeCpCnaps || '') : ''
    };
}
function _subscribeErpDefault(field, ctx) {
    var value = typeof field.default === 'function' ? field.default(ctx) : field.default;
    return value === undefined || value === null ? '' : value;
}
function _subscribeErpFieldId(groupKey, fieldKey) { return 'erp_' + groupKey + '_' + fieldKey; }

function renderSubscribeErpForm(product, amount, savedForms, sourceTrade) {
    var container = document.getElementById('subscribeErpContent');
    if (!container) return;
    var ctx = _subscribeErpContext(product, amount, sourceTrade);
    var html = '<div class="erp-flow-tip">申购时填写以下 ERP 表单；OMS 三级审批通过后，系统按步骤1 → 步骤2自动发起。带 * 为必填。</div>';
    SUBSCRIBE_ERP_FIELD_GROUPS.forEach(function(group) {
        var saved = savedForms && savedForms[group.key] ? savedForms[group.key] : {};
        html += '<div class="erp-step-card" style="margin-bottom:12px;">';
        html += '<div class="erp-step-header">' + group.title + '<span class="erp-step-tag">' + group.tag + '</span></div>';
        html += '<div class="erp-step-body"><div class="grid-2">';
        group.fields.forEach(function(field) {
            var id = _subscribeErpFieldId(group.key, field.key);
            var value = Object.prototype.hasOwnProperty.call(saved, field.key) ? saved[field.key] : _subscribeErpDefault(field, ctx);
            var fullStyle = field.full ? ' style="grid-column:1/-1;"' : '';
            html += '<div class="form-group"' + fullStyle + '><label for="' + id + '">' + field.label + (field.required ? ' <span style="color:var(--danger);">*</span>' : '') + '</label>';
            if (field.type === 'select') {
                var options = (field.options || []).slice();
                if (value && options.indexOf(value) < 0) options.unshift(value);
                html += '<select id="' + id + '"><option value="">' + (field.required ? '请选择' : '请选择（选填）') + '</option>';
                options.forEach(function(opt) { html += '<option value="' + _subscribeErpEscape(opt) + '"' + (String(value) === String(opt) ? ' selected' : '') + '>' + _subscribeErpEscape(opt) + '</option>'; });
                html += '</select>';
            } else if (field.type === 'textarea') {
                html += '<textarea id="' + id + '" rows="2">' + _subscribeErpEscape(value) + '</textarea>';
            } else if (field.type === 'file') {
                var existing = Array.isArray(value) ? value : (value ? [value] : []);
                html += '<input type="file" id="' + id + '" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png" data-existing="' + _subscribeErpEscape(existing.join('|')) + '" style="padding:5px 10px;">';
                if (existing.length) html += '<div class="form-hint">已保存附件：' + _subscribeErpEscape(existing.join('、')) + '；重新选择后追加</div>';
            } else if (field.type === 'checkbox') {
                var checkedValues = Array.isArray(value) ? value : String(value || '').split(/[、,]/);
                html += '<div style="display:flex;gap:18px;align-items:center;min-height:38px;">';
                (field.options || []).forEach(function(opt, optIndex) {
                    html += '<label style="display:flex;align-items:center;gap:5px;font-weight:400;cursor:pointer;margin-bottom:0;"><input type="checkbox"' + (optIndex === 0 ? ' id="' + id + '"' : '') + ' name="' + id + '" value="' + _subscribeErpEscape(opt) + '"' + (checkedValues.indexOf(opt) >= 0 ? ' checked' : '') + '> ' + _subscribeErpEscape(opt) + '</label>';
                });
                html += '</div>';
            } else {
                var type = field.type || 'text';
                var step = type === 'number' ? ' step="' + (field.step || '0.01') + '" min="0"' : '';
                var keepAmountLink = !savedForms || !Object.prototype.hasOwnProperty.call(saved, field.key) || Number(value) === Number(ctx.amount);
                var amountLink = field.amountLink ? ' data-amount-link="' + (keepAmountLink ? '1' : '0') + '" oninput="this.setAttribute(\'data-amount-link\',\'0\')"' : '';
                html += '<input type="' + type + '" id="' + id + '" value="' + _subscribeErpEscape(value) + '"' + step + amountLink + '>';
            }
            html += '</div>';
        });
        html += '</div></div></div>';
    });
    container.innerHTML = html;
}

function updateSubscribeErpVisibility(type) {
    var isRedeem = type === '赎回';
    var block = document.getElementById('subscribeErpBlock');
    if (block) block.style.display = isRedeem ? 'none' : 'block';
    var priority = document.getElementById('priorityField');
    if (priority) priority.style.display = 'none';
    var clearing = document.getElementById('clearingField');
    if (clearing) clearing.style.display = isRedeem ? 'block' : 'none';
    var cpCnaps = document.getElementById('cpCnapsField');
    if (cpCnaps) cpCnaps.style.display = isRedeem ? 'block' : 'none';
}

function syncSubscribeErpAmount(amount) {
    var value = Number(amount) > 0 ? String(Math.round(Number(amount) * 100) / 100) : '';
    [['payment', 'transferAmountPrincipal'], ['innovation', 'paymentAmount']].forEach(function(pair) {
        var el = document.getElementById(_subscribeErpFieldId(pair[0], pair[1]));
        if (el && el.getAttribute('data-amount-link') !== '0') el.value = value;
    });
}

function collectSubscribeErpForms() {
    var forms = { payment: {}, innovation: {} };
    SUBSCRIBE_ERP_FIELD_GROUPS.forEach(function(group) {
        group.fields.forEach(function(field) {
            var id = _subscribeErpFieldId(group.key, field.key);
            var el = document.getElementById(id);
            if (!el && field.type !== 'checkbox') { forms[group.key][field.key] = ''; return; }
            if (field.type === 'checkbox') {
                var values = [];
                document.querySelectorAll('input[name="' + id + '"]:checked').forEach(function(cb) { values.push(cb.value); });
                forms[group.key][field.key] = values.join('、');
            } else if (field.type === 'file') {
                var files = el.getAttribute('data-existing') ? el.getAttribute('data-existing').split('|').filter(Boolean) : [];
                if (el.files) Array.prototype.forEach.call(el.files, function(file) { if (files.indexOf(file.name) < 0) files.push(file.name); });
                forms[group.key][field.key] = files;
            } else {
                forms[group.key][field.key] = String(el.value || '').trim();
            }
        });
    });
    return forms;
}

function _subscribeErpBlank(value) {
    return value === undefined || value === null || (Array.isArray(value) ? value.length === 0 : String(value).trim() === '');
}
function getSubscribeErpValidationErrors(forms) {
    var errors = [];
    SUBSCRIBE_ERP_FIELD_GROUPS.forEach(function(group) {
        var values = forms && forms[group.key] ? forms[group.key] : {};
        group.fields.forEach(function(field) {
            var value = values[field.key];
            if (field.required && _subscribeErpBlank(value)) {
                errors.push({ group: group.key, key: field.key, label: field.label, message: '请填写或选择' });
            } else if (field.type === 'number' && !_subscribeErpBlank(value) && (!isFinite(Number(value)) || Number(value) < 0)) {
                errors.push({ group: group.key, key: field.key, label: field.label, message: '请输入有效的非负数字' });
            } else if (field.positive && !_subscribeErpBlank(value) && Number(value) <= 0) {
                errors.push({ group: group.key, key: field.key, label: field.label, message: '必须大于0' });
            }
        });
    });
    return errors;
}
function validateSubscribeErpForms(forms, showAlert) {
    var errors = getSubscribeErpValidationErrors(forms);
    if (!errors.length) return true;
    if (showAlert !== false) {
        var message = errors.slice(0, 8).map(function(e) { return '【' + e.label + '】' + e.message; });
        if (errors.length > 8) message.push('另有 ' + (errors.length - 8) + ' 项待完善');
        alert('请完善申购 ERP 字段：\n' + message.join('\n'));
        var block = document.getElementById('subscribeErpBlock');
        var section = document.getElementById('subscribeErpSection');
        if (block) block.style.display = 'block';
        if (section) section.style.display = 'block';
        var first = document.getElementById(_subscribeErpFieldId(errors[0].group, errors[0].key));
        if (first) { first.style.borderColor = '#ED2D00'; first.focus(); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    }
    return false;
}

function buildSubscribeErpDefaults(product, amount, sourceTrade) {
    var ctx = _subscribeErpContext(product, amount, sourceTrade);
    var forms = { payment: {}, innovation: {} };
    SUBSCRIBE_ERP_FIELD_GROUPS.forEach(function(group) {
        group.fields.forEach(function(field) {
            var value = _subscribeErpDefault(field, ctx);
            forms[group.key][field.key] = field.type === 'file' ? [] : String(value === undefined || value === null ? '' : value);
        });
    });
    return forms;
}
function _isSubscribeTrade(trade) {
    return !!trade && (String(trade.type || '').indexOf('买入') === 0 || trade.type === '申购');
}
function renderSubscribeErpDetails(trade) {
    if (!_isSubscribeTrade(trade) || (!trade.erpPaymentForm && !trade.erpInnovationForm)) return '';
    var html = '<div class="detail-section-title">ERP申购表单（发起交易时填写）</div>';
    SUBSCRIBE_ERP_FIELD_GROUPS.forEach(function(group) {
        var values = trade[group.tradeKey];
        if (!values) return;
        html += '<div style="font-size:13px;font-weight:600;color:var(--text-primary);margin:10px 0 8px;padding:6px 10px;background:var(--info-bg);border-radius:4px;">' + group.title + '</div>';
        html += '<div class="detail-info-grid" style="grid-template-columns:1fr 1fr;margin-bottom:12px;">';
        group.fields.forEach(function(field) {
            var value = values[field.key];
            if (Array.isArray(value)) value = value.join('、');
            if (field.type === 'number' && !_subscribeErpBlank(value) && isFinite(Number(value))) value = Number(value).toLocaleString('zh-CN', { maximumFractionDigits: 4 });
            if (_subscribeErpBlank(value)) value = '-';
            html += '<div class="detail-info-item"' + (field.full ? ' style="grid-column:1/-1;"' : '') + '><div class="info-label">' + field.label + '</div><div class="info-value">' + _subscribeErpEscape(value) + '</div></div>';
        });
        html += '</div>';
    });
    return html;
}

// 为既有买入演示记录补齐 ERP 表单，便于直接查看详情和提交草稿。
TRADES.forEach(function(trade) {
    if (!_isSubscribeTrade(trade) || (trade.erpPaymentForm && trade.erpInnovationForm)) return;
    var product = PRODUCTS.find(function(p) { return p.id === trade.productId; });
    var forms = buildSubscribeErpDefaults(product, trade.applyAmount, trade);
    if (!trade.erpPaymentForm) trade.erpPaymentForm = forms.payment;
    if (!trade.erpInnovationForm) trade.erpInnovationForm = forms.innovation;
});

window.addEventListener('DOMContentLoaded', function() {
    initNotification();
});
