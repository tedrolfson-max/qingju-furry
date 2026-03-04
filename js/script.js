/**
 * 个人爱好网站交互脚本
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. 爱好分类过滤功能
    const filterBtns = document.querySelectorAll('.filter-btn');
    const hobbyCards = document.querySelectorAll('.card');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // 移除所有按钮的激活状态
                filterBtns.forEach(b => b.classList.remove('active'));
                // 激活当前按钮
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                hobbyCards.forEach(card => {
                    if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                        card.style.display = 'block';
                        // 添加淡入动画
                        card.style.animation = 'fadeIn 0.5s ease forwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }

    // 2. 简单的滚动显现动画
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 给所有卡片和部分区块添加初始隐藏样式和观察者
    const animatedElements = document.querySelectorAll('.card, .section-title, .hero-content, .hero-image');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 添加 visible 类的样式规则
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(styleSheet);
});
