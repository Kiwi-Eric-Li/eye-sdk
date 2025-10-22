import config from './config'
import {generateUniqueId} from './utils'
import {addCache, getCache, clearCache} from './cache'

const originalProto = XMLHttpRequest.prototype;
const originalOpen = XMLHttpRequest.prototype.open;
const originalSend = XMLHttpRequest.prototype.send;

function isSupportBeacon(){
    return 'sendBeacon' in navigator;
}

function imgRequest(data){
    const img = new Image();
    img.src = `${config.url}?data=${encodeURIComponent(JSON.stringify(data))}`;
}

function beaconRequest(data){
    /**
     * window.requestIdleCallback() 是浏览器提供的一个 任务调度 API，
     * 用于在 浏览器空闲（idle）时执行低优先级任务。
     * 它的主要作用是让开发者在不影响页面渲染和用户交互的前提下，
     * 高效地利用空闲时间 来执行后台逻辑，比如预加载、日志上报、缓存清理等。
     */
    if(window.requestIdleCallback){
        window.requestIdleCallback(()=>{
            window.navigator.sendBeacon(config.url, data);
        }, {timeout: 3000});
    }else{
        setTimeout(() => {
            window.navigator.sendBeacon(config.url, data);
        });
    }
}

// 普通 ajax 发送请求数据
function xhrRequest(data){
    if(window.requestIdleCallback){
        window.requestIdleCallback(() => {
            const xhr = new XMLHttpRequest();
            originalOpen.call(xhr, 'post', config.url);
            originalSend.call(xhr, JSON.stringify(data));
        }, {timeout: 3000});
    }else{
        setTimeout(() => {
            const xhr = new XMLHttpRequest();
            originalOpen.call(xhr, 'post', config.url);
            originalSend.call(xhr, JSON.stringify(data));
        });
    }
}


export function report(data){
    if(!config.url){
        console.error('请设置上传 url 地址');
    }
    const reportData = JSON.stringify({
        id: generateUniqueId(),
        data
    });

    // 上报数据，使用图片的方式
    if(config.isImageUpload){
        imgRequest(reportData);
    }else{
        // 优先使用 sendBeacon
        if(window.navigator.sendBeacon){
            beaconRequest(reportData);
        }else{
            xhrRequest(reportData);
        }
    }
}

// 批量上报
export function lazyReportBatch(data){
    addCache(data);
    const dataCache = getCache();
    console.error('dataCache', dataCache);
    if(dataCache.length && dataCache.length > config.batchSize){
        report(dataCache);
        clearCache();
    }
}





