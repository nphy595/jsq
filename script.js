// 主题切换功能
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// 检查用户之前的主题偏好
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
}

// 搜索功能实现
const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');

// 所有功能列表及对应URL和描述
const features = [
    { name: '标准计算器', url: 'standard_calculator.html', description: '基本的四则运算和百分比计算' },
    { name: '科学计算器', url: 'scientific.html', description: '三角函数、指数、对数等高级计算' },
    { name: '数学工具', url: 'math_tools.html', description: '各种高级数学计算工具集合' },
    { name: '方程组计算器', url: 'equation_solver.html', description: '求解线性方程组' },
    { name: '二次方程求解', url: 'quadratic_equation.html', description: '求解二次方程的根' },
    { name: '矩阵计算器', url: 'matrix_calculator.html', description: '矩阵运算和变换' },
    { name: '多项式除法', url: 'polynomial_division.html', description: '多项式的除法运算' },
    { name: '有理根定理', url: 'rational_root.html', description: '寻找多项式的有理根' },
    { name: '完全平方三项式', url: 'perfect_square_trinomial.html', description: '分解和计算完全平方三项式' },
    { name: '开根计算器', url: 'root_calculator.html', description: '计算任意数的平方根和立方根' },
    { name: '四元数计算器', url: 'quaternion_calculator.html', description: '四元数的各种运算' },
    { name: '代入法求解', url: 'substitution_method.html', description: '用代入法解方程组' },
    { name: '单位换算', url: 'unit_converter.html', description: '各种单位换算工具集合' },
    { name: '长度换算', url: 'length_converter.html', description: '各种长度单位之间的转换' },
    { name: '重量换算', url: 'weight_converter.html', description: '各种重量单位之间的转换' },
    { name: '面积换算', url: 'area_converter.html', description: '各种面积单位之间的转换' },
    { name: '体积换算', url: 'volume_converter.html', description: '各种体积单位之间的转换' },
    { name: '温度换算', url: 'temperature_converter.html', description: '摄氏度、华氏度、开尔文转换' },
    { name: '时间换算', url: 'time_converter.html', description: '各种时间单位之间的转换' },
    { name: '速度换算', url: 'speed_converter.html', description: '各种速度单位之间的转换' },
    { name: '能量换算', url: 'energy_converter.html', description: '各种能量单位之间的转换' },
    { name: '功率换算', url: 'power_converter.html', description: '各种功率单位之间的转换' },
    { name: '压力换算', url: 'pressure_converter.html', description: '各种压力单位之间的转换' },
    { name: '函数图像绘制', url: 'function_graph.html', description: '绘制各种函数的图像' },
    { name: '三角函数计算器', url: 'trigonometric.html', description: '计算三角函数值' },
    { name: '对数指数计算器', url: 'logarithmic.html', description: '计算对数和指数函数值' }
];

// 搜索功能实现
function searchFeatures(query) {
    // 输入为空时的处理优化
    if (!query || query.trim().length < 1) {
        searchResults.innerHTML = '';
        searchResults.style.display = 'none';
        searchInput.placeholder = '搜索功能...';
        return;
    }

    const lowerQuery = query.toLowerCase().trim();
    // 改进搜索算法 - 匹配名称和描述
    const filteredFeatures = features.filter(feature => {
        const nameMatch = feature.name.toLowerCase().includes(lowerQuery);
        const descMatch = feature.description.toLowerCase().includes(lowerQuery);
        return nameMatch || descMatch;
    }).sort((a, b) => {
        // 排序优化 - 名称匹配优先于描述匹配
        const aNameMatch = a.name.toLowerCase().includes(lowerQuery);
        const bNameMatch = b.name.toLowerCase().includes(lowerQuery);
        if (aNameMatch && !bNameMatch) return -1;
        if (!aNameMatch && bNameMatch) return 1;
        return 0;
    });

    if (filteredFeatures.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item">没有找到匹配的功能</div>';
        searchResults.style.display = 'block';
        searchInput.placeholder = `搜索: ${query} - 无匹配结果`;
        return;
    }

    // 更新占位符显示匹配数量
    searchInput.placeholder = `搜索: ${query} - 找到 ${filteredFeatures.length} 个匹配`;

    // 高亮匹配文本
    function highlightText(text, query) {
        const lowerText = text.toLowerCase();
        let result = text;
        let index = lowerText.indexOf(query);
        
        while (index !== -1) {
            const before = result.substring(0, index);
            const match = result.substring(index, index + query.length);
            const after = result.substring(index + query.length);
            
            result = `${before}<span class="search-highlight">${match}</span>${after}`;
            // 继续查找下一个匹配
            index = lowerText.indexOf(query, index + query.length);
        }
        
        return result;
    }

    // 生成搜索结果
    searchResults.innerHTML = filteredFeatures.map(feature => {
        const highlightedName = highlightText(feature.name, lowerQuery);
        const highlightedDesc = highlightText(feature.description, lowerQuery);
        return `
        <div class="search-result-item">
            <a href="${feature.url}">
                <div class="search-result-name">${highlightedName}</div>
                <div class="search-result-desc">${highlightedDesc}</div>
            </a>
        </div>
        `;
    }).join('');

    searchResults.style.display = 'block';
}

// 获取搜索按钮
const searchButton = document.getElementById('search-button');

// 搜索输入事件监听 - 优化实时搜索体验
if (searchInput && searchButton) {
    // 防抖函数 - 减少延迟以增强实时感
    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    }

    // 使用防抖优化的搜索函数 - 减少延迟到100ms
    const debouncedSearch = debounce(function(query) {
        searchFeatures(query);
    }, 100);

    // 输入事件监听 - 实时响应输入变化
    searchInput.addEventListener('input', function() {
        // 立即显示正在搜索的状态
        if (this.value.length > 0) {
            searchResults.style.display = 'block';
            searchResults.innerHTML = '<div class="search-result-item">搜索中...</div>';
        }
        debouncedSearch(this.value);
    });

    // 搜索按钮点击事件监听
    searchButton.addEventListener('click', function() {
        searchFeatures(searchInput.value);
    });

    // 聚焦事件监听
    searchInput.addEventListener('focus', function() {
        if (this.value.length >= 1) {
            searchFeatures(this.value);
        }
    });

    // 点击页面其他地方关闭搜索结果
    document.addEventListener('click', function(event) {
        if (!searchInput.contains(event.target) && !searchResults.contains(event.target)) {
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';
        }
    });

    // 按下ESC键关闭搜索结果
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';
        }
    });
}

// 主题切换按钮点击事件
themeToggle.addEventListener('click', function() {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});