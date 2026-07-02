import { Outlet } from "react-router-dom";
import NaveBar from "../components/NaveBar";
import Footer from "../components/Footer";

export default function AppLayout() {
  return (
    <div
      style={{
        margin: 0,
        padding: 0,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <NaveBar />
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
