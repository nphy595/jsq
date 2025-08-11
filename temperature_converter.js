document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位名称映射
    const unitNames = {
        'celsius': '摄氏度',
        'fahrenheit': '华氏度',
        'kelvin': '开尔文',
        'rankine': '兰金度'
    };

    // 单位符号映射
    const unitSymbols = {
        'celsius': '°C',
        'fahrenheit': '°F',
        'kelvin': 'K',
        'rankine': '°R'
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

        let valueInCelsius;

        // 转换为摄氏度
        switch (sourceUnit) {
            case 'celsius':
                valueInCelsius = sourceValue;
                break;
            case 'fahrenheit':
                valueInCelsius = (sourceValue - 32) * 5 / 9;
                break;
            case 'kelvin':
                valueInCelsius = sourceValue - 273.15;
                break;
            case 'rankine':
                valueInCelsius = (sourceValue - 491.67) * 5 / 9;
                break;
        }

        let targetValue;

        // 从摄氏度转换为目标单位
        switch (targetUnit) {
            case 'celsius':
                targetValue = valueInCelsius;
                break;
            case 'fahrenheit':
                targetValue = valueInCelsius * 9 / 5 + 32;
                break;
            case 'kelvin':
                targetValue = valueInCelsius + 273.15;
                break;
            case 'rankine':
                targetValue = (valueInCelsius + 273.15) * 9 / 5;
                break;
        }

        // 更新结果
        targetValueInput.value = targetValue.toFixed(10);

        // 添加到历史记录
        addToHistory(sourceValue, sourceUnit, targetValue, targetUnit);
    }

    // 添加到历史记录
    function addToHistory(sourceValue, sourceUnit, targetValue, targetUnit) {
        const historyItem = document.createElement('li');
        historyItem.className = 'history-item';
        historyItem.textContent = `${sourceValue} ${unitSymbols[sourceUnit]} = ${targetValue.toFixed(6)} ${unitSymbols[targetUnit]}`;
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