import React from 'react'

const Header = () => {
    return (
        // <!-- Modern Hero Section --> */
        <header className="relative overflow-hidden bg-white border-b border-slate-200/80">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-indigo-50 text-indigo-600 ring-1 ring-inset ring-indigo-600/20 mb-6">
                    XR • Computer Vision • Interactive 3D
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
                    Project Showcase
                </h1>
                <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
                    A curated collection of my latest work in Mixed Reality, Virtual Reality, and Computer Vision, built with modern spatial technologies.
                </p>
            </div>
        </header>
    )
}

export default Header