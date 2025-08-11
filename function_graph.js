document.addEventListener('DOMContentLoaded', function() {
    // 初始化图表
    const ctx = document.getElementById('functionChart').getContext('2d');
    let functionChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: []
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    type: 'linear',
                    position: 'center',
                    title: {
                        display: true,
                        text: 'X轴'
                    },
                    min: -10,
                    max: 10,
                    grid: {
                        display: true
                    }
                },
                y: {
                    type: 'linear',
                    position: 'center',
                    title: {
                        display: true,
                        text: 'Y轴'
                    },
                    min: -10,
                    max: 10,
                    grid: {
                        display: true
                    }
                }
            },
            plugins: {
                legend: {
                    display: true
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            elements: {
                point: {
                    radius: 0
                }
            }
        }
    });

    // 绘制函数图像
    document.getElementById('plot-btn').addEventListener('click', function() {
        plotFunction();
    });

    // 清除图像
    document.getElementById('clear-btn').addEventListener('click', function() {
        functionChart.data.datasets = [];
        functionChart.update();
    });

    // 显示/隐藏网格
    document.getElementById('grid-toggle').addEventListener('click', function() {
        const xGridEnabled = functionChart.options.scales.x.grid.display;
        const yGridEnabled = functionChart.options.scales.y.grid.display;

        functionChart.options.scales.x.grid.display = !xGridEnabled;
        functionChart.options.scales.y.grid.display = !yGridEnabled;
        functionChart.update();
    });

    // 按下Enter键时绘制图像
    document.getElementById('function-input').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            plotFunction();
        }
    });

    // 绘制函数的主要函数
    function plotFunction() {
        const functionStr = document.getElementById('function-input').value.trim();
        if (!functionStr) {
            alert('请输入函数表达式');
            return;
        }

        // 获取坐标轴范围
        const xMin = parseFloat(document.getElementById('x-min').value);
        const xMax = parseFloat(document.getElementById('x-max').value);
        const yMin = parseFloat(document.getElementById('y-min').value);
        const yMax = parseFloat(document.getElementById('y-max').value);

        // 验证坐标轴范围
        if (isNaN(xMin) || isNaN(xMax) || isNaN(yMin) || isNaN(yMax)) {
            alert('请输入有效的坐标轴范围');
            return;
        }

        if (xMin >= xMax || yMin >= yMax) {
            alert('请确保最小值小于最大值');
            return;
        }

        // 更新图表的坐标轴范围
        functionChart.options.scales.x.min = xMin;
        functionChart.options.scales.x.max = xMax;
        functionChart.options.scales.y.min = yMin;
        functionChart.options.scales.y.max = yMax;

        // 生成x值
        const numPoints = 1000;
        const xValues = [];
        const step = (xMax - xMin) / numPoints;
        for (let i = 0; i <= numPoints; i++) {
            xValues.push(xMin + i * step);
        }

        // 计算y值
        try {
            // 创建一个安全的函数评估环境
            const safeEval = function(x) {
                // 允许的数学函数和常量
                const mathFunctions = {
                    sin: Math.sin,
                    cos: Math.cos,
                    tan: Math.tan,
                    asin: Math.asin,
                    acos: Math.acos,
                    atan: Math.atan,
                    sinh: Math.sinh,
                    cosh: Math.cosh,
                    tanh: Math.tanh,
                    exp: Math.exp,
                    log: Math.log,
                    log10: Math.log10,
                    log2: Math.log2,
                    sqrt: Math.sqrt,
                    abs: Math.abs,
                    pow: Math.pow,
                    E: Math.E,
                    PI: Math.PI
                };

                // 替换^为Math.pow
                let processedExpr = functionStr.replace(/\^/g, '**');

                // 使用Function构造函数创建函数
                const func = new Function('x', ...Object.keys(mathFunctions), 
                    `with({${Object.keys(mathFunctions).join(':mathFunctions.,')}}) {
                        return ${processedExpr};
                    }`
                );

                // 调用函数并返回结果
                return func(x, ...Object.values(mathFunctions));
            };

            // 计算所有点的y值
            const yValues = [];
            for (const x of xValues) {
                try {
                    const y = safeEval(x);
                    // 过滤掉无效值
                    if (!isNaN(y) && isFinite(y)) {
                        yValues.push(y);
                    } else {
                        yValues.push(null); // 使用null表示无效点
                    }
                } catch (error) {
                    yValues.push(null);
                }
            }

            // 更新图表数据
            functionChart.data.labels = xValues;
            functionChart.data.datasets = [{
                label: `y = ${functionStr}`,
                data: yValues,
                borderColor: 'rgb(0, 102, 204)',
                backgroundColor: 'rgba(0, 102, 204, 0.1)',
                borderWidth: 2,
                fill: false,
                tension: 0.1
            }];

            functionChart.update();
        } catch (error) {
            alert('函数表达式无效: ' + error.message);
        }
    }

    // 初始化页面时绘制一个示例函数
    document.getElementById('function-input').value = 'sin(x)';
    plotFunction();
});