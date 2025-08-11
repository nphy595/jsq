document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于米/秒）
    const conversionFactors = {
        'meter_per_second': 1,
        'kilometer_per_hour': 0.277778,  // 1 km/h = 1000/3600 m/s
        'meter_per_minute': 0.0166667,  // 1 m/min = 1/60 m/s
        'foot_per_second': 0.3048,      // 1 ft/s = 0.3048 m/s
        'foot_per_minute': 0.00508,     // 1 ft/min = 0.3048/60 m/s
        'mile_per_hour': 0.44704,       // 1 mph = 1609.344/3600 m/s
        'knot': 0.514444,               // 1 kn = 1852/3600 m/s
        'mach': 340.3                   // 1 Ma ≈ 340.3 m/s (标准大气压下，20°C)
    };

    // 单位名称映射
    const unitNames = {
        'meter_per_second': '米/秒',
        'kilometer_per_hour': '千米/小时',
        'meter_per_minute': '米/分钟',
        'foot_per_second': '英尺/秒',
        'foot_per_minute': '英尺/分钟',
        'mile_per_hour': '英里/小时',
        'knot': '节',
        'mach': '马赫'
    };

    // 单位符号映射
    const unitSymbols = {
        'meter_per_second': 'm/s',
        'kilometer_per_hour': 'km/h',
        'meter_per_minute': 'm/min',
        'foot_per_second': 'ft/s',
        'foot_per_minute': 'ft/min',
        'mile_per_hour': 'mph',
        'knot': 'kn',
        'mach': 'Ma'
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

        // 转换为米/秒
        const valueInMeterPerSecond = sourceValue * conversionFactors[sourceUnit];
        // 从米/秒转换为目标单位
        const targetValue = valueInMeterPerSecond / conversionFactors[targetUnit];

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