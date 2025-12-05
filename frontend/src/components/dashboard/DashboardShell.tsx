"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    FileText,
    BarChart3,
    AlertTriangle,
    Settings,
    LogOut,
    Star
} from "lucide-react"
import { Button } from "@/components/ui/button"

interface DashboardShellProps {
    children: React.ReactNode
}

export function DashboardShell({ children }: DashboardShellProps) {
    const pathname = usePathname()

    const sidebarItems = [
        { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { name: "Content", href: "/dashboard/content", icon: FileText },
        { name: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
        { name: "Crisis Center", href: "/dashboard/crisis", icon: AlertTriangle, variant: "destructive" },
        { name: "Settings", href: "/dashboard/settings", icon: Settings },
    ]

    return (
        <div className="flex min-h-screen flex-col md:flex-row">
            {/* Sidebar */}
            <aside className="w-full md:w-64 border-r bg-muted/30 hidden md:flex md:flex-col">
                <div className="p-6 border-b">
                    <Link href="/" className="flex items-center space-x-2">
                        <Star className="h-6 w-6 fill-primary text-primary" />
                        <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent-foreground bg-clip-text text-transparent">
                            StarCMS
                        </span>
                    </Link>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {sidebarItems.map((item) => (
                        <Link key={item.href} href={item.href}>
                            <span
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                                    pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                                    item.variant === "destructive" && "text-destructive hover:text-destructive hover:bg-destructive/10"
                                )}
                            >
                                <item.icon className="h-4 w-4" />
                                {item.name}
                            </span>
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t">
                    <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-foreground">
                        <LogOut className="h-4 w-4" />
                        Log Out
                    </Button>
                </div>
            </aside>

            {/* Mobile Header (visible only on mobile) */}
            <div className="md:hidden border-b p-4 flex items-center justify-between bg-background">
                <Link href="/" className="flex items-center space-x-2">
                    <Star className="h-5 w-5 fill-primary text-primary" />
                    <span className="font-bold text-lg">StarCMS</span>
                </Link>
                <Button variant="ghost" size="icon">
                    <LayoutDashboard className="h-5 w-5" />
                </Button>
            </div>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-background">
                <div className="container p-6 md:p-8 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    )
}
