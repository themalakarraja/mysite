import React from 'react'
import Carousel from './Carousel'

const Card = (props) => {
    return (
        <article className="group h-full bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col overflow-hidden">

            <div className="h-78 sm:h-86">
                <Carousel images={props.project_media} />
            </div>

            {/* <!-- Card Content --> */}
            <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                            {props.project_type}
                        </span>
                        <span className="text-xs font-medium text-slate-500">
                            @ {props.associated_with}
                        </span>
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900 mb-3">{props.project_title}</h3>

                    <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {props.project_description}
                    </p>

                    <ul className="space-y-2 text-sm text-slate-600 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        {
                            props.project_description_points.map(function (elem, idx) {
                                return <li key={idx} className="flex items-start gap-2">
                                    <span>{elem.point_icon}</span>
                                    <span>
                                        <strong className="text-slate-800">{elem.point_heading}:</strong> {elem.point_description}</span>
                                </li>

                            })
                        }
                    </ul>
                </div>

                <div>
                    <div className="mb-6">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold mb-2.5">Tools & Tech</h4>
                        <div className="flex flex-wrap gap-2">
                            {
                                props.tools.map(function (elem, idx) {
                                    return <span key={idx} className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200">{elem}</span>

                                })
                            }
                        </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                        {
                            props.links.map(function (elem, idx) {
                                return <a key={idx} href={elem.button_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-slate-900 text-white hover:bg-slate-800 transition shadow-sm">
                                    <i className={elem.button_icon_class}></i> {elem.button_text}
                                </a>
                            })
                        }

                    </div>
                </div>
            </div>
        </article>
    )
}

export default Card
