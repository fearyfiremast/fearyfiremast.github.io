import {  Routes, Route  } from "react-router"

import Home from "./pages/Home"
import WriteUpTemplate from "./pages/WriteUpTemplate"
import NavBar from "./components/NavBar"
import Footer from "./components/Footer"
import WriteUpDirectory from "./pages/WriteUpDirectory"

function App() {

  return (
    <div className="flex flex-col min-h-screen text-text-normal-dark">
      <NavBar/>
      <main className="flex grow">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/writeups" element={<WriteUpDirectory/>}/>
          <Route path="/writeups/:slug" element={<WriteUpTemplate/>} />
        </Routes>
      </main>
      <Footer/>
    </div>
  )
}

export default App
