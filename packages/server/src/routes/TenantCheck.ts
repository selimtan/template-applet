import { NextFunction, Response, Request } from "express"

export const checkTenant = () => {
    return (req: Request, res: Response, next: NextFunction) => {
        const tenant = req.tenant;

        if (tenant) {

            return next()


        }

        return res.status(403).json({ message: 'Tenant not found.' })
    }
}