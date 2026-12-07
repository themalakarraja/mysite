import Card from './components/Card'
import projects from '../../data/projects';
import Header from './components/Header';

const Project = () => {

    return (
        <>
            <Header />
            {/* // < !--Projects Grid Section-- > */}
            <main id="projects" className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {
                        projects.map(function (elem, idx) {
                            return <div key={idx} className="h-full">
                                <Card
                                    project_title={elem.project_title}
                                    project_type={elem.project_type}
                                    associated_with={elem.associated_with}
                                    project_description={elem.project_description}
                                    links={elem.links}
                                    project_description_points={elem.project_description_points}
                                    tools={elem.tools}
                                    project_media={elem.project_media}
                                />
                            </div>
                        })
                    }
                </div>
            </main>
        </>
    )
}

export default Project
