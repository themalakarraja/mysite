
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const navItems = [
    {
        name: "About",
        href: "/about",
    },
    {
        name: "Projects",
        href: "/projects",
        // children: [
        //     {
        //         name: "Web Development",
        //         href: "#web-development",
        //         children: [
        //             { name: "React Projects", href: "#react" },
        //             { name: "Next.js Projects", href: "#nextjs" },
        //         ],
        //     },
        //     { name: "Machine Learning", href: "#ml" },
        //     { name: "Other Projects", href: "#other" },
        // ],
    },
    {
        name: "Connect",
        href: "https://www.linkedin.com/in/themalakarraja/",
        // icon: Linkedin,
        external: true,
    },
];

const DropdownItem = ({ item, level = 0 }) => {
    const [open, setOpen] = useState(false);
    const hasChildren = item.children?.length > 0;

    return (
        <div className="relative group">
            {hasChildren ? (
                <button
                    onClick={() => setOpen(!open)}
                    onMouseEnter={() => setOpen(true)}
                    className="w-full flex items-center justify-between gap-3 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors"
                >
                    {item.name}
                    {level === 0
                        ? <ChevronDown size={14} />
                        : <ChevronRight size={14} />
                    }
                </button>
            ) : (
                item.external ? (
                    <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap"
                    >
                        {item.icon && <item.icon size={15} />}
                        {item.name}
                    </a>
                ) : (
                    <Link
                        to={item.href}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap"
                    >
                        {item.icon && <item.icon size={15} />}
                        {item.name}
                    </Link>
                )
            )}

            {hasChildren && open && (
                <div
                    onMouseLeave={() => setOpen(false)}
                    className={`absolute top-0 ${level === 0 ? "left-0 translate-y-10" : "left-full"
                        } min-w-48 bg-slate-900 border border-slate-700 rounded-lg shadow-xl p-1 z-50`}
                >
                    {item.children.map((child) => (
                        <DropdownItem
                            key={child.name}
                            item={child}
                            level={level + 1}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

const Navbar = () => {
    return (
        <nav className="bg-slate-950 text-slate-300 border-b border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Left Side */}
                    <Link
                        to="/home"
                        className="text-sm font-medium hover:text-white transition-colors"
                    >
                        Home
                    </Link>

                    {/* Right Side */}
                    <div className="flex items-center gap-4">
                        {navItems.map((item) => (
                            <DropdownItem key={item.name} item={item} />
                        ))}
                    </div>

                </div>
            </div>
        </nav>
    );
};

export default Navbar;
