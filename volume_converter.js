document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于立方米）
    const conversionFactors = {
        'cubic_meter': 1,
        'cubic_kilometer': 1000000000,
        'cubic_centimeter': 0.000001,
        'cubic_millimeter': 1e-9,
        'liter': 0.001,
        'milliliter': 1e-6,
        'cubic_inch': 0.000016387064,
        'cubic_foot': 0.0283168466,
        'cubic_yard': 0.764554858,
        'gallon_us': 0.00378541178,
        'gallon_uk': 0.00454609188,
        'fluid_ounce_us': 0.0000295735296,
        'fluid_ounce_uk': 0.0000284130625
    };

    // 单位名称映射
    const unitNames = {
        'cubic_meter': '立方米',
        'cubic_kilometer': '立方千米',
        'cubic_centimeter': '立方厘米',
        'cubic_millimeter': '立方毫米',
        'liter': '升',
        'milliliter': '毫升',
        'cubic_inch': '立方英寸',
        'cubic_foot': '立方英尺',
        'cubic_yard': '立方码',
        'gallon_us': '美加仑',
        'gallon_uk': '英加仑',
        'fluid_ounce_us': '美液盎司',
        'fluid_ounce_uk': '英液盎司'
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

        // 转换为立方米
        const valueInCubicMeters = sourceValue * conversionFactors[sourceUnit];
        // 从立方米转换为目标单位
        const targetValue = valueInCubicMeters / conversionFactors[targetUnit];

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