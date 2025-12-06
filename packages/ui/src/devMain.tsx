import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import './index.css'
import { AppletProvider } from "@appconda/react";
import { AppletId } from "./appletId";
import apiClient from "./api/client";


ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppletProvider name={AppletId} tenantId="cmfv50xs40001qc3isj0en215" userId={'abc123'} appletId={AppletId} client={apiClient}>
      <App tenantId="cmhhs7qqa0001qco9u94t6o5d" appletId={AppletId} />
    </AppletProvider>
  </React.StrictMode>
);