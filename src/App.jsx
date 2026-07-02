import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import AppLayout from "./pages/AppLayout";
import HomePage from "./pages/HomePage";
import {store} from "../src/store/store"
import "./App.css";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
