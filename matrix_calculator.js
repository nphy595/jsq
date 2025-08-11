document.addEventListener('DOMContentLoaded', function() {
    // 生成矩阵 A
    document.getElementById('generate-matrix-a').addEventListener('click', function() {
        const rows = parseInt(document.getElementById('matrix-rows-a').value);
        const cols = parseInt(document.getElementById('matrix-cols-a').value);
        generateMatrix('matrix-a-container', rows, cols, 'a');
    });

    // 生成矩阵 B
    document.getElementById('generate-matrix-b').addEventListener('click', function() {
        const rows = parseInt(document.getElementById('matrix-rows-b').value);
        const cols = parseInt(document.getElementById('matrix-cols-b').value);
        generateMatrix('matrix-b-container', rows, cols, 'b');
    });

    // 矩阵加法
    document.getElementById('add-matrices').addEventListener('click', function() {
        const matrixA = getMatrix('a');
        const matrixB = getMatrix('b');
        if (matrixA && matrixB && matrixA.length === matrixB.length && matrixA[0].length === matrixB[0].length) {
            const result = addMatrices(matrixA, matrixB);
            displayResult(result);
        } else {
            alert('矩阵维度不匹配，无法进行加法运算');
        }
    });

    // 矩阵减法
    document.getElementById('subtract-matrices').addEventListener('click', function() {
        const matrixA = getMatrix('a');
        const matrixB = getMatrix('b');
        if (matrixA && matrixB && matrixA.length === matrixB.length && matrixA[0].length === matrixB[0].length) {
            const result = subtractMatrices(matrixA, matrixB);
            displayResult(result);
        } else {
            alert('矩阵维度不匹配，无法进行减法运算');
        }
    });

    // 矩阵乘法
    document.getElementById('multiply-matrices').addEventListener('click', function() {
        const matrixA = getMatrix('a');
        const matrixB = getMatrix('b');
        if (matrixA && matrixB && matrixA[0].length === matrixB.length) {
            const result = multiplyMatrices(matrixA, matrixB);
            displayResult(result);
        } else {
            alert('矩阵维度不匹配，无法进行乘法运算');
        }
    });

    // 矩阵 A 求逆
    document.getElementById('invert-matrix-a').addEventListener('click', function() {
        const matrixA = getMatrix('a');
        if (matrixA && matrixA.length === matrixA[0].length) {
            try {
                const result = invertMatrix(matrixA);
                displayResult(result);
            } catch (error) {
                alert(error.message);
            }
        } else {
            alert('矩阵必须是方阵才能求逆');
        }
    });

    // 矩阵 B 求逆
    document.getElementById('invert-matrix-b').addEventListener('click', function() {
        const matrixB = getMatrix('b');
        if (matrixB && matrixB.length === matrixB[0].length) {
            try {
                const result = invertMatrix(matrixB);
                displayResult(result);
            } catch (error) {
                alert(error.message);
            }
        } else {
            alert('矩阵必须是方阵才能求逆');
        }
    });

    // 清除矩阵
    document.getElementById('clear-matrices').addEventListener('click', function() {
        document.getElementById('matrix-a-container').innerHTML = '<h3>矩阵 A</h3>';
        document.getElementById('matrix-b-container').innerHTML = '<h3>矩阵 B</h3>';
        document.getElementById('result-matrix').innerHTML = '';
    });

    // 初始化生成矩阵
    generateMatrix('matrix-a-container', 2, 2, 'a');
    generateMatrix('matrix-b-container', 2, 2, 'b');

    // 生成矩阵函数
    function generateMatrix(containerId, rows, cols, matrixPrefix) {
        const container = document.getElementById(containerId);
        container.innerHTML = '<h3>' + (matrixPrefix === 'a' ? '矩阵 A' : '矩阵 B') + '</h3>';

        for (let i = 0; i < rows; i++) {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'matrix-row';

            for (let j = 0; j < cols; j++) {
                const input = document.createElement('input');
                input.type = 'number';
                input.className = 'matrix-cell';
                input.id = matrixPrefix + '-' + i + '-' + j;
                input.value = 0;
                rowDiv.appendChild(input);
            }

            container.appendChild(rowDiv);
        }
    }

    // 获取矩阵数据
    function getMatrix(matrixPrefix) {
        const rows = parseInt(document.getElementById('matrix-rows-' + matrixPrefix).value);
        const cols = parseInt(document.getElementById('matrix-cols-' + matrixPrefix).value);
        const matrix = [];

        for (let i = 0; i < rows; i++) {
            const row = [];
            for (let j = 0; j < cols; j++) {
                const value = parseFloat(document.getElementById(matrixPrefix + '-' + i + '-' + j).value);
                if (isNaN(value)) {
                    alert('请输入有效的数字');
                    return null;
                }
                row.push(value);
            }
            matrix.push(row);
        }

        return matrix;
    }

    // 矩阵加法
    function addMatrices(matrixA, matrixB) {
        const rows = matrixA.length;
        const cols = matrixA[0].length;
        const result = [];

        for (let i = 0; i < rows; i++) {
            const row = [];
            for (let j = 0; j < cols; j++) {
                row.push(matrixA[i][j] + matrixB[i][j]);
            }
            result.push(row);
        }

        return result;
    }

    // 矩阵减法
    function subtractMatrices(matrixA, matrixB) {
        const rows = matrixA.length;
        const cols = matrixA[0].length;
        const result = [];

        for (let i = 0; i < rows; i++) {
            const row = [];
            for (let j = 0; j < cols; j++) {
                row.push(matrixA[i][j] - matrixB[i][j]);
            }
            result.push(row);
        }

        return result;
    }

    // 矩阵乘法
    function multiplyMatrices(matrixA, matrixB) {
        const rowsA = matrixA.length;
        const colsA = matrixA[0].length;
        const rowsB = matrixB.length;
        const colsB = matrixB[0].length;
        const result = [];

        for (let i = 0; i < rowsA; i++) {
            const row = [];
            for (let j = 0; j < colsB; j++) {
                let sum = 0;
                for (let k = 0; k < colsA; k++) {
                    sum += matrixA[i][k] * matrixB[k][j];
                }
                row.push(sum);
            }
            result.push(row);
        }

        return result;
    }

    // 矩阵求逆
    function invertMatrix(matrix) {
        const n = matrix.length;
        // 创建增广矩阵 [A|I]
        const augmented = [];
        for (let i = 0; i < n; i++) {
            augmented[i] = [...matrix[i]];
            for (let j = 0; j < n; j++) {
                augmented[i][n + j] = (i === j) ? 1 : 0;
            }
        }

        // 进行行变换
        for (let i = 0; i < n; i++) {
            // 寻找主元
            let pivotRow = i;
            for (let j = i; j < n; j++) {
                if (Math.abs(augmented[j][i]) > Math.abs(augmented[pivotRow][i])) {
                    pivotRow = j;
                }
            }

            // 交换行
            if (pivotRow !== i) {
                [augmented[i], augmented[pivotRow]] = [augmented[pivotRow], augmented[i]];
            }

            // 归一化主元行
            const pivot = augmented[i][i];
            if (Math.abs(pivot) < 1e-10) {
                throw new Error('矩阵不可逆');
            }
            for (let j = i; j < 2 * n; j++) {
                augmented[i][j] /= pivot;
            }

            // 消去其他行
            for (let j = 0; j < n; j++) {
                if (j !== i && Math.abs(augmented[j][i]) > 1e-10) {
                    const factor = augmented[j][i];
                    for (let k = i; k < 2 * n; k++) {
                        augmented[j][k] -= factor * augmented[i][k];
                    }
                }
            }
        }

        // 提取逆矩阵
        const inverse = [];
        for (let i = 0; i < n; i++) {
            inverse[i] = augmented[i].slice(n);
        }

        return inverse;
    }

    // 显示结果
    function displayResult(matrix) {
        const container = document.getElementById('result-matrix');
        container.innerHTML = '';

        if (!matrix || matrix.length === 0) {
            container.textContent = '无结果';
            return;
        }

        for (let i = 0; i < matrix.length; i++) {
            const rowDiv = document.createElement('div');
            rowDiv.className = 'matrix-row';

            for (let j = 0; j < matrix[i].length; j++) {
                const cell = document.createElement('div');
                cell.className = 'matrix-cell';
                cell.textContent = matrix[i][j].toFixed(4);
                rowDiv.appendChild(cell);
            }

            container.appendChild(rowDiv);
        }
    }
});