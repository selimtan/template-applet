import { useApplet } from "@appconda/react";
import { useNavigate } from "react-router-dom";



export const useMyNavigate = () => {
    const navigate = useNavigate();
    const { appletId, tenantId } = useApplet();
    return (path: string) => {
        navigate(`/${tenantId}/applet/${appletId}${path}`)
    };
}


export const useLink = () => {
    const { appletId, tenantId } = useApplet();
    return (path: string) => {
        return(`/${tenantId}/applet/${appletId}/${path}`);
    };
}