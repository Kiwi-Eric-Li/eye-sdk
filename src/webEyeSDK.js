import performance from './performance/index'
import error from './error/index'
import behavior from './behavior/index'
import { setConfig } from './config';
import { lazyReportBatch } from './report';

window.__webEyeSDK__ = {
    version: '0.0.1'
}

// 对 Vue 项目的错误捕获
export function install(Vue, options){
    if(__webEyeSDK__.vue) return;
    __webEyeSDK__.vue = true;
    const handler = Vue.config.errorHandler;
    Vue.config.errorHandler = function(err, vm, info){
        // 上报错误信息
        const reportData = {
            info,
            error: err?.stack,
            subType: "vue",
            type: 'error',
            startTime: window.performance.now(),
            pageUrl: window.location.href
        }
        lazyReportBatch(reportData);
        if(handler){
            handler.call(this, err, vm, info);
        }
    }
}

// 对 React 项目的错误捕获
export function errorBoundary(err, info){
    if(__webEyeSDK__.react) return;
    __webEyeSDK__.react = true;
    // 发送错误信息
    const reportData = {
        error: err?.stack,
        info,
        subType: 'react',
        type: 'error',
        startTime: window.performance.now(),
        pageUrl: window.location.href
    }
    lazyReportBatch(reportData);
}

export function init(options){
    setConfig(options);
    performance();
    error();
    behavior();
}

export default {
    install,
    errorBoundary,
    performance,
    error,
    behavior,
    init
}


