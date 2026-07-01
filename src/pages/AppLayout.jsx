import {Outlet} from "react-router-dom";
import NaveBar from "../components/NaveBar";

export default function AppLayout() {
    return(
        <div>
            <NaveBar />
            <main>
        <Outlet />
      </main>
        </div>
    )
}