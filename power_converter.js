document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于瓦特）
    const conversionFactors = {
        'watt': 1,
        'kilowatt': 1000,
        'megawatt': 1000000,
        'gigawatt': 1000000000,
        'horsepower': 735.499,
        'calorie_per_second': 4.184,
        'kilocalorie_per_hour': 1.163,
        'british_thermal_unit_per_second': 1055.06,
        'british_thermal_unit_per_hour': 0.293071,
        'foot_pound_per_second': 1.35582
    };

    // 单位名称映射
    const unitNames = {
        'watt': '瓦特',
        'kilowatt': '千瓦',
        'megawatt': '兆瓦',
        'gigawatt': '吉瓦',
        'horsepower': '马力',
        'calorie_per_second': '卡路里/秒',
        'kilocalorie_per_hour': '千卡/小时',
        'british_thermal_unit_per_second': '英热单位/秒',
        'british_thermal_unit_per_hour': '英热单位/小时',
        'foot_pound_per_second': '英尺·磅/秒'
    };

    // 单位符号映射
    const unitSymbols = {
        'watt': 'W',
        'kilowatt': 'kW',
        'megawatt': 'MW',
        'gigawatt': 'GW',
        'horsepower': 'hp',
        'calorie_per_second': 'cal/s',
        'kilocalorie_per_hour': 'kcal/h',
        'british_thermal_unit_per_second': 'BTU/s',
        'british_thermal_unit_per_hour': 'BTU/h',
        'foot_pound_per_second': 'ft·lb/s'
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

        // 转换为瓦特
        const valueInWatt = sourceValue * conversionFactors[sourceUnit];
        // 从瓦特转换为目标单位
        const targetValue = valueInWatt / conversionFactors[targetUnit];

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