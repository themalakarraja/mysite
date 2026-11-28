import React from 'react'

const Navbar = () => {
    return (

        // <!-- Glassmorphic Sticky Navbar -->
        <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <a href="#" className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                        My Portfolio
                    </a>

                    {/* <!-- Desktop Menu --> */}
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#projects" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Projects</a>
                        <a href="https://www.linkedin.com/in/themalakarraja/" target="_blank" className="text-sm font-medium bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-all flex items-center gap-2">
                            <i className="bi bi-linkedin text-indigo-400"></i> Connect
                        </a>
                    </div>

                    {/* <!-- Mobile Menu Button --> */}
                    <div className="md:hidden">
                        <button id="mobile-menu-btn" type="button" className="text-slate-300 hover:text-white p-2 focus:outline-none">
                            <i className="bi bi-list text-2xl"></i>
                        </button>
                    </div>
                </div>
            </div>

            {/* <!-- Mobile Dropdown --> */}
            <div id="mobile-menu" className="hidden md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
                <a href="#projects" className="block px-3 py-2 rounded-lg text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800">Projects</a>
                <a href="https://www.linkedin.com/in/themalakarraja/" target="_blank" className="block px-3 py-2 rounded-lg text-base font-medium text-indigo-400 hover:bg-slate-800">LinkedIn</a>
            </div>
        </nav>
    )
}

export default Navbar