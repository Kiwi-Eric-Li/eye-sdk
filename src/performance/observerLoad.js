/**
 * 页面 load 统计时间
 */
import { lazyReportBatch } from "../report"

function observerLoad(){
    window.addEventListener('pageShow', (event) => {
        requestAnimationFrame(() => {
            ['load'].forEach((type) => {
                const reportData = {
                    type: 'performance',
                    subType: type,
                    pageUrl: window.location.href,
                    startTime: performance.now() - event.timeStamp
                }
                // 发送数据
                lazyReportBatch(reportData);
            })
        })
    })
}

export default observerLoad