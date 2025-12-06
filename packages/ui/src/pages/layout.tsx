import useApi from "@/hooks/useApi"
import versionApi from '@/api/version'
import { useEffect } from "react";
import { AppSidebar } from "@/components/AppSideBar";
import { Outlet } from "react-router-dom";

export const Layout = () => {

    const getVersion = useApi(versionApi.getVersion);

    useEffect(() => {
        getVersion.request();
        return () => { }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    const a: any = null
    return (
        <div className="flex flex-row">
            <AppSidebar />
            <Outlet></Outlet>
        </div>
    )
}