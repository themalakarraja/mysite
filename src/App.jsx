import Navbar from "./pages/components/Navbar"
import Index from "./pages/index"
import { Routes, Route, Outlet } from 'react-router-dom'
import Project from "./pages/project/Project"
import NotFound from "./pages/not-found/NotFound"
import Footer from "./pages/components/Footer"
import About from "./pages/about/about"

function App() {
    return (
        <div className="bg-slate-50 text-slate-800 antialiased selection:bg-indigo-500 selection:text-white flex flex-col min-h-screen">
            <Navbar />
            <Routes>
                <Route path="/home" element={<Index />} />
                <Route path="/index" element={<Index />} />
                <Route path="/" element={<Index />} />
                
                <Route path="/projects" element={<Project />} />
                <Route path="/about" element={<About />} />

                <Route path='*' element={<NotFound />} />
            </Routes>
            <Footer/>
            <Outlet />
        </div>
    )
}

export default App
