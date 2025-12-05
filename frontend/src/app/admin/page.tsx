"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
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
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    AlertTriangle,
    Flag,
    Trash2,
    Eye,
    CheckCircle,
    XCircle,
    Users,
    FileText,
    TrendingUp,
    Shield
} from "lucide-react"

interface Report {
    id: number
    postId: number
    postAuthor: string
    postContent: string
    reason: string
    details: string
    reportedBy: string
    timestamp: string
    status: "pending" | "reviewed" | "deleted"
}

const mockReports: Report[] = [
    {
        id: 1,
        postId: 101,
        postAuthor: "John Doe",
        postContent: "This is an inappropriate post that violates community guidelines...",
        reason: "harassment",
        details: "User is harassing other members in comments",
        reportedBy: "user@example.com",
        timestamp: "2 hours ago",
        status: "pending"
    },
    {
        id: 2,
        postId: 102,
        postAuthor: "Jane Smith",
        postContent: "Spam content promoting external services...",
        reason: "spam",
        details: "Multiple spam links in the post",
        reportedBy: "admin@example.com",
        timestamp: "5 hours ago",
        status: "pending"
    },
    {
        id: 3,
        postId: 103,
        postAuthor: "Bob Wilson",
        postContent: "Spreading false information about...",
        reason: "misinformation",
        details: "Contains factually incorrect information",
        reportedBy: "moderator@example.com",
        timestamp: "1 day ago",
        status: "reviewed"
    }
]

export default function AdminPage() {
    const [isEmergencyMode, setIsEmergencyMode] = useState(false)
    const [reports, setReports] = useState(mockReports)
    const [showEmergencyDialog, setShowEmergencyDialog] = useState(false)

    const handleEmergencyToggle = (checked: boolean) => {
        if (checked) {
            setShowEmergencyDialog(true)
        } else {
            setIsEmergencyMode(false)
            localStorage.setItem("emergencyMode", "false")
        }
    }

    const confirmEmergencyMode = () => {
        setIsEmergencyMode(true)
        localStorage.setItem("emergencyMode", "true")
        setShowEmergencyDialog(false)
        // Redirect to emergency page
        window.location.href = "/admin/emergency"
    }

    const handleDeletePost = (reportId: number, postId: number) => {
        setReports(reports.map(r =>
            r.id === reportId ? { ...r, status: "deleted" as const } : r
        ))
        alert(`Post #${postId} has been deleted!`)
    }

    const handleMarkReviewed = (reportId: number) => {
        setReports(reports.map(r =>
            r.id === reportId ? { ...r, status: "reviewed" as const } : r
        ))
        alert("Report marked as reviewed!")
    }

    const getReasonBadge = (reason: string) => {
        const colors: Record<string, string> = {
            spam: "bg-orange-500/10 text-orange-500 border-orange-500/20",
            harassment: "bg-red-500/10 text-red-500 border-red-500/20",
            hate: "bg-purple-500/10 text-purple-500 border-purple-500/20",
            violence: "bg-red-600/10 text-red-600 border-red-600/20",
            misinformation: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
            other: "bg-gray-500/10 text-gray-500 border-gray-500/20"
        }
        return colors[reason] || colors.other
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "pending":
                return <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600">Pending</Badge>
            case "reviewed":
                return <Badge variant="outline" className="bg-blue-500/10 text-blue-600">Reviewed</Badge>
            case "deleted":
                return <Badge variant="outline" className="bg-red-500/10 text-red-600">Deleted</Badge>
            default:
                return <Badge variant="outline">Unknown</Badge>
        }
    }

    const pendingReports = reports.filter(r => r.status === "pending").length

    return (
        <div className="min-h-screen bg-background">
            {/* Admin Header */}
            <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Shield className="h-8 w-8" />
                        <div>
                            <h1 className="text-xl font-bold">Admin Panel</h1>
                            <p className="text-xs opacity-90">StarCONNECT Management</p>
                        </div>
                    </div>
                    <Button
                        variant="secondary"
                        onClick={() => window.location.href = "/"}
                        className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                    >
                        Logout
                    </Button>
                </div>
            </header>

            <main className="container max-w-7xl mx-auto px-4 md:px-8 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <Card className="border-l-4 border-l-blue-500">
                        <CardHeader className="pb-3">
                            <CardDescription className="flex items-center gap-2">
                                <Users className="h-4 w-4" />
                                Total Users
                            </CardDescription>
                            <CardTitle className="text-3xl">1,234</CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="border-l-4 border-l-green-500">
                        <CardHeader className="pb-3">
                            <CardDescription className="flex items-center gap-2">
                                <FileText className="h-4 w-4" />
                                Total Posts
                            </CardDescription>
                            <CardTitle className="text-3xl">5,678</CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="border-l-4 border-l-orange-500">
                        <CardHeader className="pb-3">
                            <CardDescription className="flex items-center gap-2">
                                <Flag className="h-4 w-4" />
                                Pending Reports
                            </CardDescription>
                            <CardTitle className="text-3xl text-orange-600">{pendingReports}</CardTitle>
                        </CardHeader>
                    </Card>

                    <Card className="border-l-4 border-l-purple-500">
                        <CardHeader className="pb-3">
                            <CardDescription className="flex items-center gap-2">
                                <TrendingUp className="h-4 w-4" />
                                Active Sessions
                            </CardDescription>
                            <CardTitle className="text-3xl">892</CardTitle>
                        </CardHeader>
                    </Card>
                </div>

                {/* Emergency Mode Control */}
                <Card className="mb-8 border-red-500/50 bg-red-500/5">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-red-500/10 flex items-center justify-center">
                                    <AlertTriangle className="h-6 w-6 text-red-600" />
                                </div>
                                <div>
                                    <CardTitle className="text-xl">Emergency Mode</CardTitle>
                                    <CardDescription>
                                        Activate to show only emergency page to all users
                                    </CardDescription>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <Label htmlFor="emergency-mode" className="text-sm font-medium">
                                    {isEmergencyMode ? "Active" : "Inactive"}
                                </Label>
                                <Switch
                                    id="emergency-mode"
                                    checked={isEmergencyMode}
                                    onCheckedChange={handleEmergencyToggle}
                                    className="data-[state=checked]:bg-red-600"
                                />
                            </div>
                        </div>
                    </CardHeader>
                </Card>

                {/* Reports Table */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Flag className="h-5 w-5" />
                            Reported Posts
                        </CardTitle>
                        <CardDescription>
                            Review and manage reported content
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Post ID</TableHead>
                                    <TableHead>Author</TableHead>
                                    <TableHead>Content Preview</TableHead>
                                    <TableHead>Reason</TableHead>
                                    <TableHead>Reported By</TableHead>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reports.map((report) => (
                                    <TableRow key={report.id}>
                                        <TableCell className="font-mono">#{report.postId}</TableCell>
                                        <TableCell className="font-medium">{report.postAuthor}</TableCell>
                                        <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                                            {report.postContent}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className={getReasonBadge(report.reason)}>
                                                {report.reason}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-sm">{report.reportedBy}</TableCell>
                                        <TableCell className="text-sm text-muted-foreground">{report.timestamp}</TableCell>
                                        <TableCell>{getStatusBadge(report.status)}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0"
                                                    title="View Post"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                                {report.status === "pending" && (
                                                    <>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50"
                                                            onClick={() => handleMarkReviewed(report.id)}
                                                            title="Mark as Reviewed"
                                                        >
                                                            <CheckCircle className="h-4 w-4" />
                                                        </Button>
                                                        <AlertDialog>
                                                            <AlertDialogTrigger asChild>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                                    title="Delete Post"
                                                                >
                                                                    <Trash2 className="h-4 w-4" />
                                                                </Button>
                                                            </AlertDialogTrigger>
                                                            <AlertDialogContent>
                                                                <AlertDialogHeader>
                                                                    <AlertDialogTitle>Delete Post?</AlertDialogTitle>
                                                                    <AlertDialogDescription>
                                                                        This will permanently delete post #{report.postId} by {report.postAuthor}. This action cannot be undone.
                                                                    </AlertDialogDescription>
                                                                </AlertDialogHeader>
                                                                <AlertDialogFooter>
                                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                    <AlertDialogAction
                                                                        onClick={() => handleDeletePost(report.id, report.postId)}
                                                                        className="bg-red-600 hover:bg-red-700"
                                                                    >
                                                                        Delete Post
                                                                    </AlertDialogAction>
                                                                </AlertDialogFooter>
                                                            </AlertDialogContent>
                                                        </AlertDialog>
                                                    </>
                                                )}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </main>

            {/* Emergency Mode Confirmation Dialog */}
            <AlertDialog open={showEmergencyDialog} onOpenChange={setShowEmergencyDialog}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center gap-2 text-red-600">
                            <AlertTriangle className="h-5 w-5" />
                            Activate Emergency Mode?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                            This will redirect ALL users to the emergency page and prevent access to other parts of the platform. Only administrators will be able to deactivate this mode.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={confirmEmergencyMode}
                            className="bg-red-600 hover:bg-red-700"
                        >
                            Activate Emergency Mode
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
