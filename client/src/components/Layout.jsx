import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useEffect, useState } from "react";
import { MenuIcon } from "lucide-react";

const Layout = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const pageTitles = {
        "/dashboard": "Dashboard",
        "/accounts": "Accounts",
        "/scheduler": "Scheduler",
        "/ai-composer": "AI Composer",
    };

    const title = pageTitles[location.pathname] || "Social Media Manager";

    useEffect(() => {
        document.title = title;
    }, [title]);

    return (
        <div className="flex h-screen bg-slate-50">
            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <Sidebar
                isOpen={isMobileMenuOpen}
                setIsOpen={setIsMobileMenuOpen}
            />

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                {/* Header */}
                <header className="flex items-center gap-4 p-4 bg-white border-b border-slate-200">
                    <button
                        className="p-2 text-slate-700 md:hidden"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <MenuIcon className="w-6 h-6" />
                    </button>

                    <div>
                        <h1 className="text-xl font-semibold text-slate-900">
                            {title}
                        </h1>
                        <p className="text-sm text-slate-500 hidden sm:block">
                            Manage and automate your social presence
                        </p>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-4 sm:p-6 md:p-8 xl:p-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
