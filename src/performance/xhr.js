import { lazyReportBatch } from "../report";

const originalProto = XMLHttpRequest.prototype;
const originalSend = originalProto.send;
const originalOpen = originalProto.open;

function overwriteOpenAndSend(){
    originalProto.open = function newOpen(...args){
        this.url = args[1];
        this.method = args[0];
        originalOpen.apply(this, args);
    }

    originalProto.send = function newSend(...args){
        this.startTime = Date.now();
        const onLoaded = () => {
            this.endTime = Date.now();
            this.duration = this.endTime - this.startTime;
            const {url, method, startTime, endTime, duration, status} = this;
            const reportData = {
                status,
                duration,
                startTime,
                endTime,
                url,
                method: method.toUpperCase(),
                type: 'performance',
                success: status >= 200 && status < 300,
                subType: 'xhr'
            }
            // 发送数据
            lazyReportBatch(reportData);
            this.removeEventListener('loaded', onLoaded, true);
        }

        this.addEventListener('loaded', onLoaded, true);
        originalSend.apply(this, args);
    }
}

function xhr(){
    overwriteOpenAndSend();
}

export default xhr;