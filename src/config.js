const config = {
    url: 'http://127.0.0.1:8000/api',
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