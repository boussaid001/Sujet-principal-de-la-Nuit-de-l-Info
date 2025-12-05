"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

export function EmergencyModeCheck() {
    const pathname = usePathname()
    const router = useRouter()

    useEffect(() => {
        // Check if emergency mode is active
        const isEmergencyMode = localStorage.getItem("emergencyMode") === "true"

        // Allow admin to access admin pages
        const isAdminPath = pathname?.startsWith("/admin")

        // If emergency mode is active and user is not on emergency page or admin
        if (isEmergencyMode && pathname !== "/admin/emergency" && !isAdminPath) {
            router.push("/admin/emergency")
        }
    }, [pathname, router])

    return null
}
