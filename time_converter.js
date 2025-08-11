document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于秒）
    const conversionFactors = {
        'second': 1,
        'millisecond': 0.001,
        'microsecond': 1e-6,
        'nanosecond': 1e-9,
        'minute': 60,
        'hour': 3600,
        'day': 86400,
        'week': 604800,
        'month': 2629746,  // 平均月（365.25天/12）
        'year': 31556952,  // 平均年（365.25天）
        'decade': 315569520,
        'century': 3155695200
    };

    // 单位名称映射
    const unitNames = {
        'second': '秒',
        'millisecond': '毫秒',
        'microsecond': '微秒',
        'nanosecond': '纳秒',
        'minute': '分钟',
        'hour': '小时',
        'day': '天',
        'week': '周',
        'month': '月',
        'year': '年',
        'decade': '十年',
        'century': '世纪'
    };

    // 单位符号映射
    const unitSymbols = {
        'second': 's',
        'millisecond': 'ms',
        'microsecond': 'μs',
        'nanosecond': 'ns',
        'minute': 'min',
        'hour': 'h',
        'day': 'd',
        'week': 'wk',
        'month': 'mo',
        'year': 'yr',
        'decade': 'dec',
        'century': 'cent'
    };

    // 执行转换
    function convert() {
        const sourceValue = parseFloat(sourceValueInput.value);
        const sourceUnit = sourceUnitSelect.value;
        const targetUnit = targetUnitSelect.value;

        if (isNaN(sourceValue)) {
            alert('请输入有效的数值');
            return;
        }

        // 转换为秒
        const valueInSeconds = sourceValue * conversionFactors[sourceUnit];
        // 从秒转换为目标单位
        const targetValue = valueInSeconds / conversionFactors[targetUnit];

        // 更新结果
        targetValueInput.value = targetValue.toFixed(10);

        // 添加到历史记录
        addToHistory(sourceValue, sourceUnit, targetValue, targetUnit);
    }

    // 添加到历史记录
    function addToHistory(sourceValue, sourceUnit, targetValue, targetUnit) {
        const historyItem = document.createElement('li');
        historyItem.className = 'history-item';
        historyItem.textContent = `${sourceValue} ${unitNames[sourceUnit]} (${unitSymbols[sourceUnit]}) = ${targetValue.toFixed(6)} ${unitNames[targetUnit]} (${unitSymbols[targetUnit]})`;
        historyList.prepend(historyItem);

        // 限制历史记录数量
        if (historyList.children.length > 10) {
            historyList.removeChild(historyList.lastChild);
        }
    }

    // 交换单位
    function swapUnits() {
        const tempValue = sourceValueInput.value;
        const tempUnit = sourceUnitSelect.value;

        sourceValueInput.value = targetValueInput.value;
        sourceUnitSelect.value = targetUnitSelect.value;

        targetValueInput.value = tempValue;
        targetUnitSelect.value = tempUnit;
    }

    // 为按钮添加事件监听
    convertButton.addEventListener('click', convert);
    swapButton.addEventListener('click', swapUnits);

    // 为输入框添加Enter键事件
    sourceValueInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            convert();
        }
    });

    // 初始转换
    convert();
});