import {BrowserRouter , Route,Routes} from "react-router-dom"

import AppLayout from "./pages/AppLayout"

import './App.css'

function App() {

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
