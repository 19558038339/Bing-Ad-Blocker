// ==UserScript==
// @name         Bing国内版广告屏蔽器
// @namespace    https://github.com/yourname
// @version      1.0.0
// @description  屏蔽Bing国内版搜索页面的广告内容
// @author       Zhoidr
// @match        https://cn.bing.com/*
// @match        https://www.bing.com/*
// @grant        none
// @license      MIT
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    // 等待页面加载完成后执行
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        console.log('Bing广告屏蔽器已启动');

        // 移除广告的主要函数
        removeAds();
        
        // 监听DOM变化以应对动态加载的内容
        observeDOMChanges();
        
        // 添加样式以隐藏广告相关元素
        addCustomStyles();
    }

    // 移除广告的主要逻辑
    function removeAds() {
        // 1. 移除搜索结果中的广告
        removeSponsoredResults();
        
        // 2. 移除页面底部的广告
        removeBottomAds();
        
        // 3. 移除右侧边栏广告
        removeSidebarAds();
        
        // 4. 移除搜索结果中的推广标签
        removePromotionLabels();
        
        // 5. 移除广告相关元素
        removeAdElements();
        
        // 6. 清理广告占位符
        removeAdPlaceholders();
    }

    // 移除赞助商搜索结果
    function removeSponsoredResults() {
        // 选择器可能需要根据Bing页面更新而调整
        const adSelectors = [
            'li.b_ad', // 传统广告容器
            '[data-feedbk-ads*="ad"]', // 广告反馈属性
            '[class*="ad"]', // 类名包含ad的元素
            '.b_adTop', // 顶部广告
            '[data-ptn="Ads"]', // 广告数据属性
            '.ads_adInfo', // 广告信息
            '.b_adSlug', // 广告标签
            'li[data-bm*="21"]', // 广告类型结果
            '.b_caption p:has(span.b_adbadge)', // 带广告徽章的搜索结果
            '.b_algo[data-algoid*="ad"]', // 广告算法ID
            '.adContainer', // 广告容器
            '.b_promoteText', // 推广文本
            '[class*="promo"]', // 推广相关
        ];

        adSelectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                if (isAdElement(element)) {
                    element.remove();
                    console.log('移除赞助商结果:', selector);
                }
            });
        });
    }

    // 移除页面底部广告
    function removeBottomAds() {
        const bottomAdSelectors = [
            '#b_footer', // 底部区域
            '.b_footerRight', // 底部右侧
            '.footer_ad', // 底部广告
            '.bottomAds', // 底部广告
        ];

        bottomAdSelectors.forEach(selector => {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                // 检查元素是否包含广告相关关键词
                const text = element.innerText || '';
                if (text.includes('广告') || text.includes('推广') || text.includes('Sponsored')) {
                    element.remove();
                    console.log('移除底部广告:', selector);
                }
            });
        });
    }

    // 移除右侧边栏广告
    function removeSidebarAds() {
        const sidebarSelectors = [
            '#b_context', // 右侧边栏
            '.b_rs', // 相关搜索
            '.sidebar_ad', // 边栏广告
            '#wnp_b', // 天气和新闻面板
            '.b_ans', // 答案面板（有时包含广告）
        ];

        sidebarSelectors.forEach(selector => {
            const element = document.querySelector(selector);
            if (element) {
                const text = element.innerText || '';
                // 检查是否包含广告内容
                if (text.includes('广告') || text.includes('推广') || 
                    element.querySelector('[class*="ad"]') || 
                    element.querySelector('[id*="ad"]')) {
                    element.remove();
                    console.log('移除侧边栏广告:', selector);
                }
            }
        });
    }

    // 移除推广标签
    function removePromotionLabels() {
        const promotionSelectors = [
            '.b_adbadge', // 广告徽章
            '.b_adLabel', // 广告标签
            '.adIcon', // 广告图标
            '.promoted', // 推广标签
            '.sponsored', // 赞助商标签
            '[aria-label*="广告"]', // 广告ARIA标签
            '[aria-label*="推广"]', // 推广ARIA标签
        ];

        promotionSelectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                element.remove();
                console.log('移除推广标签:', selector);
            });
        });
    }

    // 移除其他广告元素
    function removeAdElements() {
        // 移除iframe广告
        document.querySelectorAll('iframe').forEach(iframe => {
            const src = iframe.src || '';
            if (src.includes('ads') || src.includes('advertisement')) {
                iframe.remove();
                console.log('移除iframe广告');
            }
        });

        // 移除广告脚本
        document.querySelectorAll('script').forEach(script => {
            const src = script.src || '';
            const text = script.text || '';
            if (src.includes('ads') || text.includes('advertisement') || text.includes('adTag')) {
                script.remove();
                console.log('移除广告脚本');
            }
        });
    }

    // 移除广告占位符
    function removeAdPlaceholders() {
        // 有时广告移除后会留下空白区域，清理这些区域
        const emptyContainers = document.querySelectorAll('div, section, li');
        emptyContainers.forEach(container => {
            if (container.children.length === 0 && 
                container.innerText.trim() === '' && 
                container.getBoundingClientRect().height > 50) {
                container.remove();
            }
        });
    }

    // 检查元素是否为广告
    function isAdElement(element) {
        if (!element) return false;
        
        const text = element.innerText || '';
        const html = element.innerHTML || '';
        const className = element.className || '';
        const id = element.id || '';
        
        // 检查文本内容是否包含广告关键词
        const adKeywords = ['广告', '推广', 'Sponsored', 'Advertisement', 'Ads', '赞助'];
        const hasAdText = adKeywords.some(keyword => 
            text.includes(keyword) || html.includes(keyword)
        );
        
        // 检查类名或ID是否包含广告关键词
        const hasAdClass = /ad|promo|sponsor/i.test(className) || /ad|promo|sponsor/i.test(id);
        
        // 检查数据属性
        const hasAdData = element.hasAttribute('data-ad') || 
                         element.hasAttribute('data-promo') || 
                         element.hasAttribute('data-sponsor');
        
        return hasAdText || hasAdClass || hasAdData;
    }

    // 监听DOM变化以处理动态加载的广告
    function observeDOMChanges() {
        const observer = new MutationObserver((mutations) => {
            let shouldRemoveAds = false;
            
            mutations.forEach((mutation) => {
                if (mutation.addedNodes.length > 0) {
                    shouldRemoveAds = true;
                }
            });
            
            if (shouldRemoveAds) {
                // 防抖处理，避免频繁执行
                clearTimeout(window.adRemovalTimeout);
                window.adRemovalTimeout = setTimeout(removeAds, 500);
            }
        });
        
        // 开始观察文档变化
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        // 监听页面滚动，某些广告可能在滚动时加载
        window.addEventListener('scroll', () => {
            clearTimeout(window.scrollAdRemovalTimeout);
            window.scrollAdRemovalTimeout = setTimeout(removeAds, 1000);
        }, { passive: true });
        
        // 监听AJAX请求完成事件
        window.addEventListener('load', removeAds);
    }

    // 添加自定义样式来隐藏广告
    function addCustomStyles() {
        const style = document.createElement('style');
        style.id = 'bing-ad-blocker-styles';
        style.textContent = `
            /* 隐藏广告相关元素 */
            li.b_ad,
            .b_adTop,
            .ads_adInfo,
            .b_adSlug,
            .b_adbadge,
            .b_adLabel,
            .adIcon,
            .promoted,
            .sponsored,
            [data-ptn="Ads"],
            [aria-label*="广告"],
            [aria-label*="推广"] {
                display: none !important;
            }
            
            /* 清理广告移除后的空白 */
            .b_results > li:empty {
                display: none !important;
            }
            
            /* 添加提示信息 */
            .b_results:after {
                content: "广告已被屏蔽 - Bing广告屏蔽器";
                display: block;
                text-align: center;
                padding: 10px;
                color: #666;
                font-size: 12px;
                border-top: 1px solid #eee;
                margin-top: 20px;
            }
        `;
        document.head.appendChild(style);
    }

    // 添加一个按钮手动刷新页面并重新屏蔽广告
    function addRefreshButton() {
        const refreshBtn = document.createElement('button');
        refreshBtn.textContent = '刷新屏蔽广告';
        refreshBtn.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 9999;
            background: #0084ff;
            color: white;
            border: none;
            border-radius: 20px;
            padding: 10px 15px;
            font-size: 12px;
            cursor: pointer;
            box-shadow: 0 2px 5px rgba(0,0,0,0.2);
        `;
        refreshBtn.addEventListener('click', () => {
            removeAds();
            refreshBtn.textContent = '广告已刷新';
            setTimeout(() => {
                refreshBtn.textContent = '刷新屏蔽广告';
            }, 2000);
        });
        document.body.appendChild(refreshBtn);
    }

    // 可选：添加刷新按钮（默认注释掉）
    // addRefreshButton();
})();