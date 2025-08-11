document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于帕斯卡）
    const conversionFactors = {
        'pascal': 1,
        'kilopascal': 1000,
        'megapascal': 1000000,
        'bar': 100000,
        'millibar': 100,
        'atmosphere': 101325,
        'millimeter_mercury': 133.322,
        'centimeter_water': 98.0665,
        'pound_per_square_inch': 6894.76,
        'torr': 133.322
    };

    // 单位名称映射
    const unitNames = {
        'pascal': '帕斯卡',
        'kilopascal': '千帕',
        'megapascal': '兆帕',
        'bar': '巴',
        'millibar': '毫巴',
        'atmosphere': '标准大气压',
        'millimeter_mercury': '毫米汞柱',
        'centimeter_water': '厘米水柱',
        'pound_per_square_inch': '磅/平方英寸',
        'torr': '托'
    };

    // 单位符号映射
    const unitSymbols = {
        'pascal': 'Pa',
        'kilopascal': 'kPa',
        'megapascal': 'MPa',
        'bar': 'bar',
        'millibar': 'mbar',
        'atmosphere': 'atm',
        'millimeter_mercury': 'mmHg',
        'centimeter_water': 'cmH₂O',
        'pound_per_square_inch': 'psi',
        'torr': 'Torr'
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

        // 转换为帕斯卡
        const valueInPascal = sourceValue * conversionFactors[sourceUnit];
        // 从帕斯卡转换为目标单位
        const targetValue = valueInPascal / conversionFactors[targetUnit];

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