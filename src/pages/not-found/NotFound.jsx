import React from 'react'

const NotFound = () => {
  return (
    <header className="relative overflow-hidden bg-white border-b border-slate-200/80">
            <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 text-center">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6">
                    404! NotFound
                </h1>
            </div>
        </header>
  )
}

export default NotFound