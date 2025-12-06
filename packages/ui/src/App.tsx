import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import useSWR from 'swr';
import { ThemeProvider } from '@mui/material/styles'
import { CssBaseline, StyledEngineProvider } from '@mui/material'
import { useApplet, useEmploid } from "@appconda/react";
import { useEffect, useState } from "react";
import "./globals.css";
import { SidebarProvider } from "./components/ui/sidebar";
import { Layout } from "./pages/layout";
import OverviewPage from "./pages/home";
import LeadsPage from "./pages/leads";
import OpportunitiesPage from "./pages/opportunities";
import ContactsPage from "./pages/contacts";
import AccountsPage from "./pages/accounts";
import DealsPage from "./pages/deals";


export default function App({ tenantId, appletId }: { tenantId: string, appletId: string }) {


    const applet = useApplet();

    const { layout } = useApplet();
    useEffect(() => {
        if (layout != null) {
            layout.setTitle('CRM');
        }
    }, [appletId]);

    return (
        <>
            <SidebarProvider>
                <BrowserRouter>
                    <div className="w-full h-full">
                        <Routes>
                            <Route path={`/:tenantId/applet/${appletId}`} element={<Layout />}>
                                {/* index → default route (örn. sadece /:tenantId/applet/:appletId) */}
                                <Route index element={<Navigate to={`/${tenantId}/applet/${appletId}/overview`} replace />} />

                                <Route path="overview" element={<OverviewPage></OverviewPage>} />
                                <Route path="leads" element={<LeadsPage></LeadsPage>} />
                                <Route path="opportunities" element={<OpportunitiesPage></OpportunitiesPage>} />
                                <Route path="contacts" element={<ContactsPage></ContactsPage>} />
                                <Route path="accounts" element={<AccountsPage></AccountsPage>} />
                                <Route path="deals" element={<DealsPage></DealsPage>} />

                            </Route>

                            <Route path="*" element={<>Not Found</>} />
                        </Routes>
                    </div>
                </BrowserRouter>
            </SidebarProvider>
        </>
    );
}
