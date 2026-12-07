import { ArrowUpRight, BriefcaseBusiness, Code2, Layers3, Sparkles } from "lucide-react";

const skillGroups = [
    {
        title: "Programming languages",
        icon: Code2,
        skills: ["Java", "Python", "C#", "JavaScript", "C++", "Go", "Rust", "SQL"],
    },
    {
        title: "Backend & distributed systems",
        icon: BriefcaseBusiness,
        skills: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Spring Security", "Hibernate", "JWT authentication", "REST APIs", "Apache Kafka", "RabbitMQ", "Redis", "Event-driven architecture"],
    },
    {
        title: "XR & immersive technology",
        icon: Layers3,
        // featured: true,
        skills: ["Unity", "XR (AR / VR / MR)", "Spatial computing", "Meta Quest", "Meta XR SDK", "XR Interaction Toolkit", "OpenXR", "Hand tracking", "Simulation development"],
    },
    {
        title: "3D graphics & visualization",
        icon: Sparkles,
        skills: ["Three.js", "VTK.js", "WebGL", "3D visualization", "Medical visualization", "Patient-specific 3D visualization"],
    },
    {
        title: "System design & architecture",
        skills: ["Microservices", "Design patterns", "SOLID principles", "System design"],
    },
    {
        title: "Databases",
        skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"],
    },
    {
        title: "Cloud & DevOps",
        skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "CI/CD"],
    },
    {
        title: "Data structures & algorithms",
        skills: ["Arrays", "Linked lists", "Stacks", "Queues", "Trees", "Graphs", "Hash tables", "Heaps", "Sorting", "Searching", "Recursion"],
    },
    {
        title: "Automation & testing",
        skills: ["Selenium", "Python automation", "Web scraping", "JUnit", "Mockito", "Unit testing", "Integration testing"],
    },
    {
        title: "Tools & delivery",
        skills: ["Git", "GitHub", "Maven", "Gradle", "Postman", "Swagger", "Jira", "Agile", "Scrum", "Sprint planning", "Task estimation", "Project planning"],
    },
];

function About() {
    return (
        <main className="flex-1">

            <section className="mx-auto grid max-w-7xl gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-8">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Professional background</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">Technology with a human impact.</h2>
                    <div className="mt-6 space-y-5 text-base leading-7 text-slate-600">
                        <p>
                            An XR and Spatial Computing professional with 10 years of industry experience in developing Virtual Reality (VR), Augmented Reality (AR), Mixed Reality (MR), and immersive 3D applications. Specializes in Unity3D, C#, medical visualization, surgical simulation, and immersive healthcare solutions. Experienced in developing production-ready immersive applications for Meta Quest and other XR platforms, with expertise in OpenXR, XR Interaction Toolkit, hand tracking, and patient-specific 3D visualization.
                        </p>
                    </div>
                    <a href="https://www.linkedin.com/in/themalakarraja/" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-cyan-700">
                        Connect on LinkedIn <ArrowUpRight size={16} />
                    </a>
                </div>

                <div>
                    <div className="mb-7 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-700">Technical skills</p>
                            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">A broad toolkit, built through practice.</h2>
                        </div>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {skillGroups.map(({ title, icon: Icon, skills, featured }) => (
                            <article key={title} className={`rounded-2xl border p-5 ${featured ? "border-cyan-200 bg-cyan-50/70 sm:col-span-2" : "border-slate-200 bg-white"}`}>
                                <div className="mb-4 flex items-center gap-2.5">
                                    {Icon && <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600"><Icon size={16} /></span>}
                                    <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {skills.map((skill) => (
                                        <span key={skill} className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-600">{skill}</span>
                                    ))}
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}

export default About;
