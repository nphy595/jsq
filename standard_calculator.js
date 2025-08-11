// 标准计算器功能实现
document.addEventListener('DOMContentLoaded', function() {
    // 检查是否在标准计算器页面
    if (document.getElementById('standard-result')) {
        const resultDisplay = document.getElementById('standard-result');
        let currentInput = '0';
        let firstOperand = null;
        let operator = null;
        let shouldResetScreen = false;

        // 数字按钮点击事件
        document.querySelectorAll('.number[id^="standard-"]').forEach(button => {
            const number = button.id.replace('standard-', '');
            button.addEventListener('click', () => appendNumber(number));
        });

        // 运算符按钮点击事件
        document.querySelectorAll('.operator[id^="standard-"]').forEach(button => {
            const op = button.textContent;
            button.addEventListener('click', () => setOperation(op));
        });

        // 等号按钮点击事件
        document.getElementById('standard-equals').addEventListener('click', calculate);

        // 清除按钮点击事件
        document.getElementById('standard-clear').addEventListener('click', clear);

        // 退格按钮点击事件
        document.getElementById('standard-backspace').addEventListener('click', backspace);

        // 小数点按钮点击事件
        document.getElementById('standard-decimal').addEventListener('click', appendDecimal);

        // 正负号切换按钮点击事件
        document.getElementById('standard-negative').addEventListener('click', toggleSign);

        // 百分比按钮点击事件
        document.getElementById('standard-percentage').addEventListener('click', calculatePercentage);

        // 记忆功能按钮点击事件
        document.getElementById('standard-memory-clear').addEventListener('click', memoryClear);
        document.getElementById('standard-memory-recall').addEventListener('click', memoryRecall);
        document.getElementById('standard-memory-add').addEventListener('click', memoryAdd);
        document.getElementById('standard-memory-subtract').addEventListener('click', memorySubtract);

        let memoryValue = 0;
        const memoryIndicator = document.querySelector('.memory-indicator');

        function appendNumber(number) {
            if (currentInput === '0' || shouldResetScreen) {
                currentInput = number;
                shouldResetScreen = false;
            } else {
                currentInput += number;
            }
            updateDisplay();
        }

        function appendDecimal() {
            if (shouldResetScreen) {
                currentInput = '0.';
                shouldResetScreen = false;
            } else if (!currentInput.includes('.')) {
                currentInput += '.';
            }
            updateDisplay();
        }

        function setOperation(op) {
            if (operator !== null) {
                calculate();
            }
            firstOperand = parseFloat(currentInput);
            operator = op;
            shouldResetScreen = true;
        }

        function calculate() {
            if (operator === null || shouldResetScreen) return;

            const secondOperand = parseFloat(currentInput);
            let result = 0;

            switch (operator) {
                case '+':
                    result = firstOperand + secondOperand;
                    break;
                case '-':
                    result = firstOperand - secondOperand;
                    break;
                case '×':
                    result = firstOperand * secondOperand;
                    break;
                case '÷':
                    if (secondOperand === 0) {
                        result = '错误';
                    } else {
                        result = firstOperand / secondOperand;
                    }
                    break;
                default:
                    return;
            }

            // 处理结果显示，避免过多小数位
            if (typeof result === 'number') {
                if (result % 1 !== 0) {
                    result = result.toFixed(10).replace(/\.?0+$/, '');
                }
            }

            currentInput = String(result);
            operator = null;
            firstOperand = null;
            shouldResetScreen = true;
            updateDisplay();
        }

        function clear() {
            currentInput = '0';
            firstOperand = null;
            operator = null;
            shouldResetScreen = false;
            updateDisplay();
        }

        function backspace() {
            if (shouldResetScreen) {
                currentInput = '0';
                shouldResetScreen = false;
            } else if (currentInput.length > 1) {
                currentInput = currentInput.slice(0, -1);
            } else {
                currentInput = '0';
            }
            updateDisplay();
        }

        function toggleSign() {
            if (currentInput === '0') return;

            if (currentInput.startsWith('-')) {
                currentInput = currentInput.slice(1);
            } else {
                currentInput = '-' + currentInput;
            }
            updateDisplay();
        }

        function calculatePercentage() {
            const value = parseFloat(currentInput);
            currentInput = String(value / 100);
            updateDisplay();
        }

        function memoryClear() {
            memoryValue = 0;
            memoryIndicator.style.visibility = 'hidden';
        }

        function memoryRecall() {
            currentInput = String(memoryValue);
            shouldResetScreen = true;
            updateDisplay();
        }

        function memoryAdd() {
            memoryValue += parseFloat(currentInput);
            memoryIndicator.style.visibility = 'visible';
            shouldResetScreen = true;
        }

        function memorySubtract() {
            memoryValue -= parseFloat(currentInput);
            memoryIndicator.style.visibility = 'visible';
            shouldResetScreen = true;
        }

        function updateDisplay() {
            // 处理过长的数字显示
            if (currentInput.length > 12) {
                if (currentInput === '错误') {
                    resultDisplay.textContent = currentInput;
                } else {
                    // 转换为科学计数法
                    const num = parseFloat(currentInput);
                    resultDisplay.textContent = num.toExponential(8);
                }
            } else {
                resultDisplay.textContent = currentInput;
            }
        }

        // 初始化内存指示器
        memoryIndicator.style.visibility = 'hidden';
    }
});