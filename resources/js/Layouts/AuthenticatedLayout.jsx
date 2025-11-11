import ApplicationLogo from '@/Components/ApplicationLogo';
import Dropdown from '@/Components/Dropdown';
import NavLink from '@/Components/NavLink';
import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { Menu, X, Home, User, Settings } from 'lucide-react';

export default function AuthenticatedLayout({ header, children }) {
    const user = usePage().props.auth.user;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-gray-100 flex">
            {/* Sidebar */}
            <div
                className={`fixed z-40 inset-y-0 left-0 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} sm:translate-x-0`}
            >
                <div className="flex items-center justify-between h-16 px-4 border-b">
                    <Link href="/" className="flex items-center gap-2">
                        <ApplicationLogo className="block h-8 w-auto text-gray-700" />
                        <span className="text-lg font-semibold text-gray-700">Dashboard</span>
                    </Link>
                    <button
                        className="sm:hidden text-gray-500"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <nav className="mt-6 flex flex-col space-y-1">
                    <NavLink
                        href={route('dashboard')}
                        active={route().current('dashboard')}
                        className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-indigo-600 rounded-lg transition"
                    >
                        <Home className="w-5 h-5 mr-3" />
                        <span className="font-medium">Home</span>
                    </NavLink>

                    <NavLink
                        href={route('profile.edit')}
                        active={route().current('profile.edit')}
                        className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-indigo-600 rounded-lg transition"
                    >
                        <User className="w-5 h-5 mr-3" />
                        <span className="font-medium">Profile</span>
                    </NavLink>

                    <NavLink
                        href="#"
                        active={false}
                        className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-indigo-600 rounded-lg transition"
                    >
                        <Settings className="w-5 h-5 mr-3" />
                        <span className="font-medium">Settings</span>
                    </NavLink>
                </nav>

            </div>

            {/* Overlay for mobile */}
            {sidebarOpen && (
                <div
                    onClick={() => setSidebarOpen(false)}
                    className="fixed inset-0 bg-black bg-opacity-40 z-30 sm:hidden"
                ></div>
            )}

            {/* Main content area */}
            <div className="flex flex-col flex-1 sm:ml-64">
                {/* Top navbar */}
                <nav className="border-b border-gray-200 bg-white h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="text-gray-600 focus:outline-none sm:hidden"
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                        <h1 className="text-lg font-semibold text-gray-700">Welcome, {user.name}</h1>
                    </div>

                    <Dropdown>
                        <Dropdown.Trigger>
                            <button className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-gray-800">
                                {user.name}
                                <svg
                                    className="w-4 h-4"
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                            </button>
                        </Dropdown.Trigger>

                        <Dropdown.Content>
                            <Dropdown.Link href={route('profile.edit')}>Profile</Dropdown.Link>
                            <Dropdown.Link href={route('logout')} method="post" as="button">
                                Log Out
                            </Dropdown.Link>
                        </Dropdown.Content>
                    </Dropdown>
                </nav>

                {/* Header */}
                {header && (
                    <header className="bg-white shadow">
                        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
                            {header}
                        </div>
                    </header>
                )}

                {/* Main content */}
                <main className="p-6">{children}</main>
            </div>
        </div>
    );
}
