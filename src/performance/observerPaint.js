/**
 * 统计 FP 的时间
 */
import { lazyReportBatch } from "../report";

function observerPaint(){

    const entryHandler = (list) => {

        for(const entry of list.getEntries()){
            if(entry.name === 'first-paint'){
                observer.disconnect();
                const json = entry.toJSON();
                const reportData = {
                    ...json,
                    type: 'performance',
                    subType: entry.name,
                    pageUrl: window.location.href
                }

                // 发送数据
                lazyReportBatch(reportData);
            }
        }
    }

    // 统计和计算FP的时间
    const observer = new PerformanceObserver(entryHandler);
    // buffered: true   确保观察所有paint事件
    observer.observe({type: 'paint', buffered: true});

}

export default observerPaint;