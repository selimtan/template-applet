import { Request, Response, NextFunction } from 'express'
import versionsService from '../../services/versions'
import { sdk } from '../../AppcondaSDK';

const getVersion = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const apiResponse = await versionsService.getVersion();
         // const { getSDKForService } = require("@appconda/node");
        const a = await sdk.emploid.ListAgentFlows({tenantId: req.tenant as string})
        return res.json(a)
    } catch (error) {
        next(error)
    }
}

export default {
    getVersion
}
