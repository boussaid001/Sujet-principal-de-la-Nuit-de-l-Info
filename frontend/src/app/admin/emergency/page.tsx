"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Shield } from "lucide-react"

export default function EmergencyPage() {
    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        // Simple admin check - in production, use proper authentication
        const currentPath = window.location.pathname
        setIsAdmin(currentPath.includes('/admin'))
    }, [])

    const handleDeactivate = () => {
        if (confirm("Deactivate Emergency Mode?")) {
            localStorage.setItem("emergencyMode", "false")
            window.location.href = "/admin"
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-600 via-orange-600 to-red-700 flex items-center justify-center p-4">
            <div className="max-w-2xl w-full space-y-6">
                {/* Emergency Alert */}
                <Card className="border-4 border-white shadow-2xl">
                    <CardHeader className="text-center pb-4">
                        <div className="flex justify-center mb-4">
                            <div className="h-20 w-20 rounded-full bg-red-600 flex items-center justify-center animate-pulse">
                                <AlertTriangle className="h-12 w-12 text-white" />
                            </div>
                        </div>
                        <CardTitle className="text-3xl md:text-4xl font-bold text-red-600">
                            EMERGENCY MODE ACTIVE
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="text-center space-y-4">
                            <p className="text-lg font-semibold">
                                StarCONNECT is currently in emergency mode
                            </p>
                            <p className="text-muted-foreground">
                                We are experiencing technical difficulties or addressing an urgent situation.
                                All platform features are temporarily unavailable.
                            </p>
                            <div className="p-4 bg-muted rounded-lg">
                                <p className="text-sm font-medium mb-2">What you can do:</p>
                                <ul className="text-sm text-muted-foreground space-y-1 text-left">
                                    <li>• Check back in a few minutes</li>
                                    <li>• Follow our social media for updates</li>
                                    <li>• Contact support if you have urgent concerns</li>
                                </ul>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                            <Button variant="outline" size="lg" className="gap-2">
                                Check Status
                            </Button>
                            <Button variant="outline" size="lg" className="gap-2">
                                Contact Support
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Admin Control (Only visible to admins) */}
                {isAdmin && (
                    <Card className="border-2 border-white/50 bg-white/10 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-white flex items-center gap-2">
                                <Shield className="h-5 w-5" />
                                Admin Controls
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Button
                                onClick={handleDeactivate}
                                className="w-full bg-white text-red-600 hover:bg-white/90"
                                size="lg"
                            >
                                Deactivate Emergency Mode
                            </Button>
                        </CardContent>
                    </Card>
                )}

                {/* Footer */}
                <div className="text-center text-white/80 text-sm">
                    <p>© 2024 StarCONNECT. We apologize for the inconvenience.</p>
                </div>
            </div>
        </div>
    )
}
