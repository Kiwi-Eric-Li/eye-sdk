import { lazyReportBatch } from "../report";

export default function error(){
    // 捕获资源加载失败的错误：css, js, img
    window.addEventListener("error", (e) => {
        const target = e.target;
        if(!target){    // 如果是js的错误，则直接return
            return ;
        }
        if(target.src || target.href){
            const url = target.src || target.href;
            const reportData = {
                type: 'error',
                subType: 'resource',
                url,
                html: target.outerHTML,
                pageUrl: window.location.href,
                paths: e.path
            }
            // 发送数据
            lazyReportBatch(reportData);
        }
    }, true);

    // 捕获js的错误
    window.onerror = function(msg, url, lineNo, columnNo, error){
        const reportData = {
            type: 'error',
            subType: 'js',
            msg,
            url,
            lineNo,
            columnNo,
            stack: error.stack,
            pageUrl: window.location.href,
            startTime: performance.now()
        }
        // 发送数据
        lazyReportBatch(reportData);
    }

    // 捕获 promise, async / await 错误
    window.addEventListener('unhandledrejection', (e) => {
        const reportData = {
            type: 'error',
            subType: 'promise',
            reason: e.reason?.stack,
            pageUrl: window.location.href,
            startTime: performance.now()
        }
        // 发送数据
        lazyReportBatch(reportData);
    }, true);
}