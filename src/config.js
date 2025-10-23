const config = {
    url: '',    // 上报后端接口地址
    projectName: 'eye-sdk',
    isImageUpload: false,
    batchSize: 5
}

export function setConfig(options){
    for(const key in config){
        if(options[key]){
            config[key] = options[key];
        }
    }
}

export default config;