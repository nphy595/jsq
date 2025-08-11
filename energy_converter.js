document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于焦耳）
    const conversionFactors = {
        'joule': 1,
        'kilojoule': 1000,
        'megajoule': 1000000,
        'gigajoule': 1000000000,
        'calorie': 4.184,
        'kilocalorie': 4184,
        'watt_hour': 3600,
        'kilowatt_hour': 3600000,
        'megawatt_hour': 3600000000,
        'british_thermal_unit': 1055.06,
        'foot_pound': 1.35582
    };

    // 单位名称映射
    const unitNames = {
        'joule': '焦耳',
        'kilojoule': '千焦',
        'megajoule': '兆焦',
        'gigajoule': '吉焦',
        'calorie': '卡路里',
        'kilocalorie': '千卡',
        'watt_hour': '瓦时',
        'kilowatt_hour': '千瓦时',
        'megawatt_hour': '兆瓦时',
        'british_thermal_unit': '英热单位',
        'foot_pound': '英尺·磅'
    };

    // 单位符号映射
    const unitSymbols = {
        'joule': 'J',
        'kilojoule': 'kJ',
        'megajoule': 'MJ',
        'gigajoule': 'GJ',
        'calorie': 'cal',
        'kilocalorie': 'kcal',
        'watt_hour': 'Wh',
        'kilowatt_hour': 'kWh',
        'megawatt_hour': 'MWh',
        'british_thermal_unit': 'BTU',
        'foot_pound': 'ft·lb'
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

        // 转换为焦耳
        const valueInJoule = sourceValue * conversionFactors[sourceUnit];
        // 从焦耳转换为目标单位
        const targetValue = valueInJoule / conversionFactors[targetUnit];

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