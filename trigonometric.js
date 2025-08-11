document.addEventListener('DOMContentLoaded', function() {
    // 计算三角函数值
    document.getElementById('calculate-btn').addEventListener('click', function() {
        calculateTrigonometric();
    });

    // 计算反三角函数值
    document.getElementById('calculate-inverse-btn').addEventListener('click', function() {
        calculateInverseTrigonometric();
    });

    // 按下Enter键时计算
    document.getElementById('angle-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateTrigonometric();
        }
    });

    document.getElementById('inverse-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            calculateInverseTrigonometric();
        }
    });

    // 计算三角函数的主要函数
    function calculateTrigonometric() {
        const angle = parseFloat(document.getElementById('angle-input').value);
        const unit = document.getElementById('unit-selector').value;

        if (isNaN(angle)) {
            alert('请输入有效的角度值');
            return;
        }

        // 转换为弧度
        let radians;
        if (unit === 'deg') {
            radians = angle * Math.PI / 180;
        } else if (unit === 'grad') {
            radians = angle * Math.PI / 200;
        } else {
            radians = angle;
        }

        // 计算三角函数值
        const sinValue = Math.sin(radians);
        const cosValue = Math.cos(radians);
        const tanValue = Math.tan(radians);
        const cotValue = 1 / tanValue;
        const secValue = 1 / cosValue;
        const cscValue = 1 / sinValue;

        // 更新结果显示
        document.getElementById('sin-result').textContent = sinValue.toFixed(6);
        document.getElementById('cos-result').textContent = cosValue.toFixed(6);
        document.getElementById('tan-result').textContent = tanValue.toFixed(6);
        document.getElementById('cot-result').textContent = cotValue.toFixed(6);
        document.getElementById('sec-result').textContent = secValue.toFixed(6);
        document.getElementById('csc-result').textContent = cscValue.toFixed(6);
    }

    // 计算反三角函数的主要函数
    function calculateInverseTrigonometric() {
        const value = parseFloat(document.getElementById('inverse-input').value);
        const functionType = document.getElementById('inverse-function-selector').value;

        if (isNaN(value)) {
            alert('请输入有效的函数值');
            return;
        }

        // 检查值是否在有效范围内
        let radians;
        try {
            if (functionType === 'asin') {
                if (value < -1 || value > 1) {
                    throw new Error('反正弦函数的输入值必须在[-1, 1]范围内');
                }
                radians = Math.asin(value);
            } else if (functionType === 'acos') {
                if (value < -1 || value > 1) {
                    throw new Error('反余弦函数的输入值必须在[-1, 1]范围内');
                }
                radians = Math.acos(value);
            } else if (functionType === 'atan') {
                radians = Math.atan(value);
            }

            // 转换为角度
            const degrees = radians * 180 / Math.PI;

            // 更新结果显示
            document.getElementById('inverse-deg-result').textContent = degrees.toFixed(6) + '°';
            document.getElementById('inverse-rad-result').textContent = radians.toFixed(6) + ' rad';
        } catch (error) {
            alert(error.message);
        }
    }

    // 初始化页面示例
    document.getElementById('angle-input').value = '45';
    calculateTrigonometric();
});