import { createRoot } from 'react-dom/client'
import NavSidebar from './components/NavSidebar.tsx'
import InfoHeader from './components/InfoHeader.tsx'
import Workspace from './components/Workspace.tsx'
import './App.css'

const root = createRoot(document.getElementById('root')!)
root.render(
    <div className="app-container">
        <div className="app-sidebar">
            <NavSidebar />
        </div>

        <div className="app-header">
            <InfoHeader />
        </div>

        <div className="app-workspace">
            <Workspace />
        </div>
    </div>
)