import { getSDKForService } from "@appconda/sdk";



export const sdk = getSDKForService();

export const ListWorkers = sdk.emploid.ListWorkers.bind(sdk.emploid);
