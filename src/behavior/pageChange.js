import {generateUniqueId} from '../utils'
import {lazyReportBatch} from '../report'

export default function pageChange(){
    let oldUrl = "";

    window.addEventListener('hashchange', (event) => {
        console.error('hashchange', event);
        const newUrl = event.newURL;
        const reportData = {
            from: oldUrl,
            to: newUrl,
            type: 'behavior',
            subType: 'hashchange',
            startTime: performance.now(),
            uuid: generateUniqueId()
        };
        lazyReportBatch(reportData);
        oldUrl = newUrl;
    }, true);

    let from = "";
    window.addEventListener('popstate', (event) => {
        console.error('popstate', event);
        const to = window.location.href;
        const reportData = {
            from: from,
            to: to,
            type: 'behavior',
            subType: 'popstate',
            startTime: performance.now(),
            uuid: generateUniqueId()
        };
        lazyReportBatch(reportData);
        from = to;
    }, true);
}



