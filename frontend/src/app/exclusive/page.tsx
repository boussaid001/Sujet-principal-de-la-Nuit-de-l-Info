"use client"

import { useState } from "react"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Lock, Unlock, Star, Video, FileText, Image as ImageIcon, Download, ExternalLink, Link as LinkIcon, Plus } from "lucide-react"

interface ExclusiveContent {
    id: number
    title: string
    type: "video" | "document" | "code" | "design" | "image" | "link"
    description: string
    points: number
    instructor: string
    contentType: "pdf" | "video" | "link"
    contentUrl?: string
    fileName?: string
}

const exclusiveContent: ExclusiveContent[] = [
    {
        id: 1,
        title: "Advanced React Masterclass - Full Recording",
        type: "video",
        description: "Complete 4-hour masterclass on advanced React patterns, performance optimization, and best practices.",
        points: 300,
        instructor: "Dr. Sarah Johnson",
        contentType: "video",
        fileName: "react-masterclass.mp4",
        contentUrl: "#"
    },
    {
        id: 2,
        title: "Premium UI Design Templates Pack",
        type: "design",
        description: "50+ professional UI templates for web and mobile applications. Figma and Sketch files included.",
        points: 450,
        instructor: "Emma Rodriguez",
        contentType: "link",
        contentUrl: "https://figma.com/premium-templates"
    },
    {
        id: 3,
        title: "Full-Stack Project Source Code",
        type: "code",
        description: "Complete source code for a production-ready e-commerce platform with documentation.",
        points: 600,
        instructor: "Prof. Michael Chen",
        contentType: "pdf",
        fileName: "ecommerce-source-code.pdf",
        contentUrl: "#"
    }
]

export default function ExclusiveContentPage() {
    const [userPoints] = useState(1250)
    const [unlockedContent, setUnlockedContent] = useState<number[]>([])
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [newContent, setNewContent] = useState({
        title: "",
        description: "",
        points: "",
        type: "video" as "video" | "document" | "code" | "design" | "image" | "link",
        contentType: "pdf" as "pdf" | "video" | "link",
        contentUrl: "",
        file: null as File | null
    })

    const handleUnlock = (contentId: number, points: number, title: string) => {
        if (userPoints >= points) {
            setUnlockedContent([...unlockedContent, contentId])
            alert(`"${title}" unlocked successfully! ${points} points deducted.`)
        } else {
            alert(`Insufficient points! You need ${points - userPoints} more points.`)
        }
    }

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setNewContent({ ...newContent, file })
        }
    }

    const handleCreateContent = () => {
        console.log("Creating exclusive content:", newContent)
        alert("Exclusive content created successfully!")
        setIsCreateOpen(false)
        setNewContent({
            title: "",
            description: "",
            points: "",
            type: "video",
            contentType: "pdf",
            contentUrl: "",
            file: null
        })
    }

    const handleDownload = (content: ExclusiveContent) => {
        alert(`Downloading ${content.fileName || 'content'}...`)
    }

    const handleOpenLink = (url: string) => {
        window.open(url, '_blank')
    }

    const getTypeIcon = (type: string) => {
        switch (type) {
            case "video":
                return <Video className="h-5 w-5" />
            case "document":
            case "code":
                return <FileText className="h-5 w-5" />
            case "design":
            case "image":
                return <ImageIcon className="h-5 w-5" />
            case "link":
                return <LinkIcon className="h-5 w-5" />
            default:
                return <Star className="h-5 w-5" />
        }
    }

    const getTypeBadge = (type: string) => {
        const colors: Record<string, string> = {
            video: "bg-red-500/10 text-red-500 border-red-500/20",
            document: "bg-blue-500/10 text-blue-500 border-blue-500/20",
            code: "bg-green-500/10 text-green-500 border-green-500/20",
            design: "bg-purple-500/10 text-purple-500 border-purple-500/20",
            image: "bg-orange-500/10 text-orange-500 border-orange-500/20",
            link: "bg-pink-500/10 text-pink-500 border-pink-500/20"
        }
        return colors[type] || ""
    }

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-4xl font-bold mb-2">Exclusive Content</h1>
                        <p className="text-muted-foreground">Premium resources available only to our community members</p>
                    </div>

                    <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
                        <DialogTrigger asChild>
                            <Button className="gap-2">
                                <Plus className="h-4 w-4" />
                                Create Content
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>Create Exclusive Content</DialogTitle>
                                <DialogDescription>
                                    Upload premium content or provide a link to share
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Content Title *</Label>
                                    <Input
                                        id="title"
                                        placeholder="e.g., Premium Design Resources"
                                        value={newContent.title}
                                        onChange={(e) => setNewContent({ ...newContent, title: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="description">Description *</Label>
                                    <Textarea
                                        id="description"
                                        placeholder="Describe what's included..."
                                        value={newContent.description}
                                        onChange={(e) => setNewContent({ ...newContent, description: e.target.value })}
                                        className="min-h-[100px]"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="points">Points Required *</Label>
                                    <Input
                                        id="points"
                                        type="number"
                                        placeholder="300"
                                        value={newContent.points}
                                        onChange={(e) => setNewContent({ ...newContent, points: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="type">Content Category *</Label>
                                    <select
                                        id="type"
                                        value={newContent.type}
                                        onChange={(e) => setNewContent({ ...newContent, type: e.target.value as any })}
                                        className="w-full px-3 py-2 border rounded-md bg-background"
                                    >
                                        <option value="video">Video</option>
                                        <option value="document">Document</option>
                                        <option value="code">Code</option>
                                        <option value="design">Design</option>
                                        <option value="image">Image</option>
                                        <option value="link">Link</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <Label>Upload Type *</Label>
                                    <div className="grid grid-cols-3 gap-2">
                                        <Button
                                            type="button"
                                            variant={newContent.contentType === "pdf" ? "default" : "outline"}
                                            onClick={() => setNewContent({ ...newContent, contentType: "pdf" })}
                                            className="gap-2"
                                        >
                                            <FileText className="h-4 w-4" />
                                            PDF
                                        </Button>
                                        <Button
                                            type="button"
                                            variant={newContent.contentType === "video" ? "default" : "outline"}
                                            onClick={() => setNewContent({ ...newContent, contentType: "video" })}
                                            className="gap-2"
                                        >
                                            <Video className="h-4 w-4" />
                                            Video
                                        </Button>
                                        <Button
                                            type="button"
                                            variant={newContent.contentType === "link" ? "default" : "outline"}
                                            onClick={() => setNewContent({ ...newContent, contentType: "link" })}
                                            className="gap-2"
                                        >
                                            <LinkIcon className="h-4 w-4" />
                                            Link
                                        </Button>
                                    </div>
                                </div>

                                {newContent.contentType === "link" ? (
                                    <div className="space-y-2">
                                        <Label htmlFor="contentUrl">Content Link *</Label>
                                        <Input
                                            id="contentUrl"
                                            type="url"
                                            placeholder="https://example.com/exclusive-content"
                                            value={newContent.contentUrl}
                                            onChange={(e) => setNewContent({ ...newContent, contentUrl: e.target.value })}
                                        />
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <Label htmlFor="file">Upload {newContent.contentType === "pdf" ? "PDF" : "Video"} *</Label>
                                        <Input
                                            id="file"
                                            type="file"
                                            accept={newContent.contentType === "pdf" ? ".pdf" : "video/*"}
                                            onChange={handleFileUpload}
                                        />
                                        {newContent.file && (
                                            <p className="text-sm text-muted-foreground">
                                                Selected: {newContent.file.name}
                                            </p>
                                        )}
                                    </div>
                                )}
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
                                <Button
                                    onClick={handleCreateContent}
                                    disabled={!newContent.title || !newContent.description || !newContent.points ||
                                        (newContent.contentType === "link" ? !newContent.contentUrl : !newContent.file)}
                                >
                                    Create Content
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {exclusiveContent.map((content) => {
                        const isUnlocked = unlockedContent.includes(content.id)

                        return (
                            <Card key={content.id} className={`relative ${!isUnlocked ? 'opacity-90' : ''}`}>
                                {!isUnlocked && (
                                    <div className="absolute top-4 right-4 z-10">
                                        <div className="bg-background/95 backdrop-blur-sm rounded-full p-2 border shadow-sm">
                                            <Lock className="h-5 w-5 text-muted-foreground" />
                                        </div>
                                    </div>
                                )}

                                <CardHeader>
                                    <div className="flex items-start gap-3 mb-2">
                                        <div className={`p-2 rounded-lg border ${getTypeBadge(content.type)}`}>
                                            {getTypeIcon(content.type)}
                                        </div>
                                        <Badge variant="outline" className="capitalize">
                                            {content.type}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-xl">{content.title}</CardTitle>
                                    <CardDescription className="text-sm">
                                        by {content.instructor}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="space-y-4">
                                    <p className="text-sm text-muted-foreground">
                                        {content.description}
                                    </p>

                                    <div className="pt-4 border-t">
                                        {isUnlocked ? (
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-2 text-green-600">
                                                    <Unlock className="h-4 w-4" />
                                                    <span className="text-sm font-medium">Unlocked</span>
                                                </div>
                                                {content.contentType === "link" ? (
                                                    <Dialog>
                                                        <DialogTrigger asChild>
                                                            <Button className="w-full gap-2" variant="outline">
                                                                <ExternalLink className="h-4 w-4" />
                                                                View Link
                                                            </Button>
                                                        </DialogTrigger>
                                                        <DialogContent>
                                                            <DialogHeader>
                                                                <DialogTitle>Exclusive Content Link</DialogTitle>
                                                                <DialogDescription>
                                                                    Access your exclusive content below
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <div className="p-4 bg-muted rounded-lg">
                                                                <a
                                                                    href={content.contentUrl}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="text-primary hover:underline break-all"
                                                                >
                                                                    {content.contentUrl}
                                                                </a>
                                                            </div>
                                                            <DialogFooter>
                                                                <Button onClick={() => handleOpenLink(content.contentUrl!)} className="gap-2">
                                                                    <ExternalLink className="h-4 w-4" />
                                                                    Open in New Tab
                                                                </Button>
                                                            </DialogFooter>
                                                        </DialogContent>
                                                    </Dialog>
                                                ) : (
                                                    <Button
                                                        onClick={() => handleDownload(content)}
                                                        className="w-full gap-2"
                                                        variant="outline"
                                                    >
                                                        <Download className="h-4 w-4" />
                                                        Download {content.contentType === "pdf" ? "PDF" : "Video"}
                                                    </Button>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="space-y-3">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm text-muted-foreground">Required:</span>
                                                    <span className="text-xl font-bold text-primary">⭐ {content.points}</span>
                                                </div>
                                                <Button
                                                    className="w-full gap-2"
                                                    onClick={() => handleUnlock(content.id, content.points, content.title)}
                                                    disabled={userPoints < content.points}
                                                >
                                                    <Lock className="h-4 w-4" />
                                                    {userPoints >= content.points ? "Unlock Content" : "Insufficient Points"}
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        )
                    })}
                </div>

                <div className="mt-12 p-6 bg-primary/5 border border-primary/10 rounded-lg">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                        <Star className="h-5 w-5 text-primary" />
                        How to Earn More Points
                    </h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Complete courses and quizzes</li>
                        <li>• Participate in community discussions</li>
                        <li>• Share valuable content</li>
                        <li>• Refer friends to the platform</li>
                    </ul>
                </div>
            </main>
        </div>
    )
}
