import React from 'react'

const Footer = () => {
    return (
        // <!-- Footer -->
        <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-8 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
                <p>&copy; {new Date().getFullYear()} Raja Malakar. All rights reserved.</p>
            </div>
        </footer>
        
    )
}

export default Footer