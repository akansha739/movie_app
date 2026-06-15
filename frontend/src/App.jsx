
import Favorite from "./pages/favorite"
import Home from "./pages/home"
import { Routes,Route } from "react-router-dom"
import Navbar from "./components/navbar"
import { MovieProvider } from "./context/movieContext"

function App() {
  
  return (
    <MovieProvider>
      <Navbar/>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/favorite" element={<Favorite/>}/>
        </Routes>

      </main>
    </MovieProvider>
  )
}


export default App
