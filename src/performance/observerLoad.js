/**
 * 页面 load 统计时间
 */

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
                // 发送数据 todo
            })
        })
    })
}

export default observerLoad