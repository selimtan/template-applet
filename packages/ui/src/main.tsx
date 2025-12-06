
import ReactDOM from 'react-dom/client';
import App from './App'
import './index.css'
import { AppletId } from "./appletId.js";


(window as any)[AppletId] = {
  mount(container: HTMLElement, props?: any) {
    const root = ReactDOM.createRoot(container)
    root.render(<App {...props} />)
  },
  Applet: (props?: any) => {
    return (
      <App {...props} />
    )
  },
  
  tab: () => {
    return (
      <div>sdfsfsd</div>
    )
  }

}
