{/* <Workspace /> is the part of the UI that's most interactive. It includes all
control elements and is designed to be modular via drag-and-drop. This
component, by itself, does not move around the screen. */}
import MasterChannel from "./MasterChannel.tsx";
import SelectedChannel from "./SelectedChannel.tsx";
import Compressor from "./Compressor.tsx";
import Equalizer from "./Equalizer.tsx";
import FaderBank from "./FaderBank.tsx";
import Gate from "./Gate.tsx";
import "./Workspace.css"
export default function Workspace() {    
    return (
        <div className="workspace">
            <div className="ws-faderbank">
                <FaderBank /> 
            </div>
              
            <div className="ws-selectedchannel">
                <SelectedChannel />
            </div>

            <div className="ws-masterchannel">
                <MasterChannel />
            </div>
            
            <div className="ws-compressor">
                <Compressor />
            </div>

            <div className="ws-gate">
                <Gate />
            </div>

            <div className="ws-equalizer">
                <Equalizer />
            </div>
        </div>
    );
}