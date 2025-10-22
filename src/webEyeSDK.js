window.__webEyeSDK__ = {
    version: '0.0.1'
}

// 对 Vue 项目的错误捕获
export function install(Vue, options){
    if(__webEyeSDK__.vue) return;
    __webEyeSDK__.vue = true;
    const handler = Vue.config.errorHandler;
    Vue.config.errorHandler = function(err, vm, info){
        // 发送信息
        // ...
        if(handler){
            handler.call(this, err, vm, info);
        }
    }

}

// 对 React 项目的错误捕获
function errorBoundary(err){
    if(__webEyeSDK__.react) return;
    __webEyeSDK__.react = true;
    // 发送信息

}

export default {
    install,
    errorBoundary
}


