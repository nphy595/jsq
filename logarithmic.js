document.addEventListener('DOMContentLoaded', function() {
    // 获取DOM元素
    const functionBtns = document.querySelectorAll('.function-btn');
    const logInputs = document.getElementById('log-inputs');
    const lnInputs = document.getElementById('ln-inputs');
    const expInputs = document.getElementById('exp-inputs');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultValue = document.getElementById('result-value');

    // 为函数选择按钮添加点击事件
    functionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有按钮的active类
            functionBtns.forEach(b => b.classList.remove('active'));
            // 为当前按钮添加active类
            this.classList.add('active');
            // 隐藏所有输入区域
            logInputs.style.display = 'none';
            lnInputs.style.display = 'none';
            expInputs.style.display = 'none';
            // 显示对应的输入区域
            const functionType = this.getAttribute('data-function');
            if (functionType === 'log') {
                logInputs.style.display = 'block';
            } else if (functionType === 'ln') {
                lnInputs.style.display = 'block';
            } else if (functionType === 'exp') {
                expInputs.style.display = 'block';
            }
        });
    });

    // 为计算按钮添加点击事件
    calculateBtn.addEventListener('click', function() {
        calculate();
    });

    // 为输入框添加Enter键事件
    document.getElementById('log-base').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculate();
    });
    document.getElementById('log-arg').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculate();
    });
    document.getElementById('ln-arg').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculate();
    });
    document.getElementById('exp-base').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculate();
    });
    document.getElementById('exp-exponent').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') calculate();
    });

    // 计算函数
    function calculate() {
        // 获取当前选中的函数类型
        const activeBtn = document.querySelector('.function-btn.active');
        const functionType = activeBtn.getAttribute('data-function');

        let result;

        try {
            if (functionType === 'log') {
                // 常用对数计算
                const base = parseFloat(document.getElementById('log-base').value);
                const arg = parseFloat(document.getElementById('log-arg').value);

                if (isNaN(base) || isNaN(arg)) {
                    throw new Error('请输入有效的数字');
                }
                if (base <= 0 || base === 1) {
                    throw new Error('底数必须大于0且不等于1');
                }
                if (arg <= 0) {
                    throw new Error('真数必须大于0');
                }

                result = Math.log10(arg) / Math.log10(base);
            } else if (functionType === 'ln') {
                // 自然对数计算
                const arg = parseFloat(document.getElementById('ln-arg').value);

                if (isNaN(arg)) {
                    throw new Error('请输入有效的数字');
                }
                if (arg <= 0) {
                    throw new Error('真数必须大于0');
                }

                result = Math.log(arg);
            } else if (functionType === 'exp') {
                // 指数计算
                const base = parseFloat(document.getElementById('exp-base').value);
                const exponent = parseFloat(document.getElementById('exp-exponent').value);

                if (isNaN(base) || isNaN(exponent)) {
                    throw new Error('请输入有效的数字');
                }

                result = Math.pow(base, exponent);
            }

            // 更新结果显示
            resultValue.textContent = result.toFixed(6);
        } catch (error) {
            alert(error.message);
        }
    }

    // 初始化计算
    calculate();
});