import Navbar from "./components/Navbar"
import Header from "./components/Header"
import Project from "./components/Project"
import Footer from "./components/Footer"

function App() {
    return (
        <div className="bg-slate-50 text-slate-800 antialiased selection:bg-indigo-500 selection:text-white flex flex-col min-h-screen">
            <Navbar />
            <Header />
            <Project />
            <Footer />
        </div>
    )
}

export default App
