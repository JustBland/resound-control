import { createRoot } from 'react-dom/client'
import NavSidebar from './components/NavSidebar.tsx'
import InfoHeader from './components/InfoHeader.tsx'
import './App.css'

const root = createRoot(document.getElementById('root')!)
root.render(
    <div className="app-shell">
        <NavSidebar />

        <div className="app-content">
            <InfoHeader />

            <div className="workspace">

            </div>
        </div>
    </div>
)