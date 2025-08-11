document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const sourceValueInput = document.getElementById('source-value');
    const sourceUnitSelect = document.getElementById('source-unit');
    const targetValueInput = document.getElementById('target-value');
    const targetUnitSelect = document.getElementById('target-unit');
    const convertButton = document.getElementById('convert-button');
    const swapButton = document.getElementById('swap-units');
    const historyList = document.getElementById('history-list');

    // 单位转换系数（相对于千克）
    const conversionFactors = {
        'kilogram': 1,
        'gram': 0.001,
        'milligram': 1e-6,
        'ton': 1000,
        'pound': 0.45359237,
        'ounce': 0.0283495231,
        'slug': 14.5939029,
        'ton_us': 907.18474,
        'ton_uk': 1016.0469088
    };

    // 单位名称映射
    const unitNames = {
        'kilogram': '千克',
        'gram': '克',
        'milligram': '毫克',
        'ton': '吨',
        'pound': '磅',
        'ounce': '盎司',
        'slug': '斯勒格',
        'ton_us': '美吨',
        'ton_uk': '英吨'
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

        // 转换为千克
        const valueInKilograms = sourceValue * conversionFactors[sourceUnit];
        // 从千克转换为目标单位
        const targetValue = valueInKilograms / conversionFactors[targetUnit];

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