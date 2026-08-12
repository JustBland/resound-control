{/* <Workspace /> is the part of the UI that's most interactive. It includes all
control elements and is designed to be modular via drag-and-drop. This
component, by itself, does not move around the screen. */}
import ChannelSelect from "./ChannelSelect.tsx";
import FaderBank from "./FaderBank.tsx";
import MasterChannel from "./MasterChannel.tsx";
import "./Workspace.css"
export default function Workspace() {    
    return (
        <div className="workspace">
            <FaderBank />
            <ChannelSelect />
            <MasterChannel />
        </div>
    );
}