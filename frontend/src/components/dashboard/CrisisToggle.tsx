"use client"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { AlertTriangle, ShieldAlert } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export function CrisisToggle() {
    const [isCrisisMode, setIsCrisisMode] = useState(false)

    return (
        <div className={cn(
            "rounded-lg border p-4 transition-colors",
            isCrisisMode ? "bg-destructive/10 border-destructive" : "bg-card"
        )}>
            <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                        <AlertTriangle className={cn("h-5 w-5", isCrisisMode ? "text-destructive" : "text-muted-foreground")} />
                        <Label className="text-base font-semibold">Crisis Mode</Label>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        Activate emergency protocols and dark site.
                    </p>
                </div>

                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Switch checked={isCrisisMode} />
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
                                <ShieldAlert className="h-5 w-5" />
                                {isCrisisMode ? "Deactivate Crisis Mode?" : "Activate Crisis Mode?"}
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                                {isCrisisMode
                                    ? "This will restore normal operations. Your standard website will be visible again."
                                    : "This will immediately replace your public website with the Emergency Landing Page. All social syndication will be paused."
                                }
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                                onClick={() => setIsCrisisMode(!isCrisisMode)}
                                className={cn(isCrisisMode ? "bg-primary" : "bg-destructive hover:bg-destructive/90")}
                            >
                                {isCrisisMode ? "Restore Normal Operations" : "ACTIVATE CRISIS MODE"}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>

            {isCrisisMode && (
                <div className="mt-4 p-3 bg-destructive text-destructive-foreground rounded text-sm font-medium animate-pulse text-center">
                    ⚠️ CRISIS MODE ACTIVE - DARK SITE DEPLOYED
                </div>
            )}
        </div>
    )
}
