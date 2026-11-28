import React from 'react'

const Footer = () => {
    return (
        // <!-- Footer -->
        <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 py-8 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
                <p>&copy; 2026 Raja Malakar. All rights reserved.</p>
                <a href="https://www.linkedin.com/in/themalakarraja/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition">
                    <i className="bi bi-linkedin text-indigo-400"></i> LinkedIn Profile
                </a>
            </div>
        </footer>
    )
}

export default Footer