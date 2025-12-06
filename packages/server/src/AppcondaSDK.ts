

console.log(process.env._APP_APPCONDA_ENDPOINT);
console.log('LLLLL')
export const nodeSdk: any = require('@appconda/node');

export let sdk =  nodeSdk.getSDKForService(process.env._APP_APPCONDA_ENDPOINT);


