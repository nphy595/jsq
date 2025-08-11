document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于平方米）
    const conversionFactors = {
        'square_meter': 1,
        'square_kilometer': 1000000,
        'square_centimeter': 0.0001,
        'square_millimeter': 0.000001,
        'hectare': 10000,
        'are': 100,
        'square_inch': 0.00064516,
        'square_foot': 0.09290304,
        'square_yard': 0.83612736,
        'square_mile': 2589988.110336,
        'acre': 4046.8564224
    };

    // 单位名称映射
    const unitNames = {
        'square_meter': '平方米',
        'square_kilometer': '平方千米',
        'square_centimeter': '平方厘米',
        'square_millimeter': '平方毫米',
        'hectare': '公顷',
        'are': '公亩',
        'square_inch': '平方英寸',
        'square_foot': '平方英尺',
        'square_yard': '平方码',
        'square_mile': '平方英里',
        'acre': '英亩'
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

        // 转换为平方米
        const valueInSquareMeters = sourceValue * conversionFactors[sourceUnit];
        // 从平方米转换为目标单位
        const targetValue = valueInSquareMeters / conversionFactors[targetUnit];

        // 更新结果
        targetValueInput.value = targetValue.toFixed(10);

        // 添加到历史记录
        addToHistory(sourceValue, sourceUnit, targetValue, targetUnit);
    }

    // 添加到历史记录
    function addToHistory(sourceValue, sourceUnit, targetValue, targetUnit) {
        const historyItem = document.createElement('li');
        historyItem.className = 'history-item';
        historyItem.textContent = `${sourceValue} ${unitNames[sourceUnit]} = ${targetValue.toFixed(6)} ${unitNames[targetUnit]}`;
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