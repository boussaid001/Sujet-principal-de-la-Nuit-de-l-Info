"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import {
    Heart,
    MessageCircle,
    Share2,
    Send,
    Image as ImageIcon,
    Video,
    X,
    RefreshCw,
    BookOpen,
    Flag,
    Trash2
} from "lucide-react"

interface Post {
    id: number
    author: {
        name: string
        avatar: string
        role?: "student" | "professor"
    }
    content: string
    image?: string
    video?: string
    likes: number
    comments: Array<{
        id: number
        author: string
        content: string
        role?: "student" | "professor"
    }>
    timestamp: string
}

interface CreatePostProps {
    onCreatePost: (content: string, media?: { type: 'image' | 'video', url: string }) => void
}

const STORY_TEMPLATES = [
    "🌟 **Behind the Scenes**\n\nEver wondered what goes into [Project/Activity]? Here's a sneak peek at our process...\n\n#BehindTheScenes #WorkLife",
    "💡 **Lesson Learned**\n\nI used to believe that [Old Belief], but recently I discovered that [New Insight]. Here is why this changed everything for me...\n\n#Growth #Learning",
    "🚀 **Milestone Celebration**\n\nWe just hit a major milestone! 🎉 [Describe Milestone]. I want to thank everyone who supported us along the way.\n\n#Success #Grateful",
    "❓ **Question of the Day**\n\nI've been thinking about [Topic] lately. What is your take on [Specific Question]? Let's discuss in the comments! 👇\n\n#Discussion #Community",
    "🔥 **Hot Take**\n\nUnpopular opinion: [Opinion]. I know this might be controversial, but here is my reasoning...\n\n#HotTake #Thoughts"
]

export function CreatePost({ onCreatePost }: CreatePostProps) {
    const [content, setContent] = useState("")
    const [mediaPreview, setMediaPreview] = useState<{ type: 'image' | 'video', url: string } | null>(null)
    const [isExpanded, setIsExpanded] = useState(false)
    const [templateIndex, setTemplateIndex] = useState(0)

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const url = URL.createObjectURL(file)
            setMediaPreview({ type: 'image', url })
        }
    }

    const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            const url = URL.createObjectURL(file)
            setMediaPreview({ type: 'video', url })
        }
    }

    const handleSubmit = () => {
        if (content.trim()) {
            onCreatePost(content, mediaPreview || undefined)
            setContent("")
            setMediaPreview(null)
            setIsExpanded(false)
        }
    }

    const handleStorytelling = () => {
        setContent(STORY_TEMPLATES[templateIndex])
        setTemplateIndex((prev) => (prev + 1) % STORY_TEMPLATES.length)
        setIsExpanded(true)
    }

    const handleReformulate = () => {
        if (!content) return
        const reformulations = [
            `✨ ${content} ✨\n\n#Inspired`,
            `📢 Listen up! ${content} 🚀`,
            `${content}\n\n(Thoughts? 👇)`,
            `🔥 ${content} 🔥`
        ]
        const randomRef = reformulations[Math.floor(Math.random() * reformulations.length)]
        setContent(randomRef)
    }

    return (
        <Card className="w-full">
            <CardContent className="pt-4 md:pt-6 px-4">
                <div className="flex gap-3">
                    <div className="h-8 w-8 md:h-10 md:w-10 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0 text-sm md:text-base">
                        U
                    </div>
                    <div className="flex-1 min-w-0">
                        {isExpanded ? (
                            <div className="space-y-3">
                                <Textarea
                                    placeholder="What's on your mind?"
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    className="min-h-[120px] resize-none text-base"
                                />

                                {mediaPreview && (
                                    <div className="relative mt-2">
                                        <button
                                            onClick={() => setMediaPreview(null)}
                                            className="absolute top-2 right-2 bg-background/80 hover:bg-background rounded-full p-1 z-10 shadow-sm"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                        {mediaPreview.type === 'image' ? (
                                            <img src={mediaPreview.url} alt="Upload preview" className="rounded-lg max-h-60 md:max-h-96 w-full object-cover" />
                                        ) : (
                                            <video src={mediaPreview.url} controls className="rounded-lg max-h-60 md:max-h-96 w-full" />
                                        )}
                                    </div>
                                )}

                                <div className="flex flex-col gap-3 pt-2 border-t">
                                    <div className="flex flex-wrap gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={handleStorytelling}
                                            className="flex-1 sm:flex-none gap-2 text-xs sm:text-sm"
                                        >
                                            <BookOpen className="h-4 w-4 text-purple-500" />
                                            Storytelling
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={handleReformulate}
                                            disabled={!content}
                                            className="flex-1 sm:flex-none gap-2 text-xs sm:text-sm"
                                        >
                                            <RefreshCw className="h-4 w-4 text-blue-500" />
                                            Reformuler
                                        </Button>
                                    </div>

                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex gap-1 sm:gap-2">
                                            <Label htmlFor="image-upload" className="cursor-pointer">
                                                <div className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-md hover:bg-muted transition-colors">
                                                    <ImageIcon className="h-5 w-5 text-green-500" />
                                                    <span className="text-xs sm:text-sm hidden sm:inline">Photo</span>
                                                </div>
                                                <input
                                                    id="image-upload"
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={handleImageUpload}
                                                />
                                            </Label>
                                            <Label htmlFor="video-upload" className="cursor-pointer">
                                                <div className="flex items-center gap-2 px-2 sm:px-3 py-2 rounded-md hover:bg-muted transition-colors">
                                                    <Video className="h-5 w-5 text-red-500" />
                                                    <span className="text-xs sm:text-sm hidden sm:inline">Video</span>
                                                </div>
                                                <input
                                                    id="video-upload"
                                                    type="file"
                                                    accept="video/*"
                                                    className="hidden"
                                                    onChange={handleVideoUpload}
                                                />
                                            </Label>
                                        </div>
                                        <Button onClick={handleSubmit} disabled={!content.trim()} size="sm" className="px-4 sm:px-6">
                                            Post
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={() => setIsExpanded(true)}
                                className="w-full text-left px-4 py-3 rounded-full bg-muted/50 hover:bg-muted transition-colors text-muted-foreground text-sm md:text-base"
                            >
                                What's on your mind?
                            </button>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

interface PostCardProps {
    post: Post
    onLike: (postId: number) => void
    onComment: (postId: number, comment: string) => void
    onDeleteComment: (postId: number, commentId: number) => void
}

export function PostCard({ post, onLike, onComment, onDeleteComment }: PostCardProps) {
    const [showComments, setShowComments] = useState(false)
    const [commentText, setCommentText] = useState("")
    const [isLiked, setIsLiked] = useState(false)
    const [reportReason, setReportReason] = useState("")
    const [reportDetails, setReportDetails] = useState("")
    const [isReportOpen, setIsReportOpen] = useState(false)

    const handleLike = () => {
        setIsLiked(!isLiked)
        onLike(post.id)
    }

    const handleComment = () => {
        if (commentText.trim()) {
            onComment(post.id, commentText)
            setCommentText("")
        }
    }

    const handleReport = () => {
        console.log("Report submitted:", { postId: post.id, reason: reportReason, details: reportDetails })
        alert("Report submitted successfully! Admin will review this post.")
        setReportReason("")
        setReportDetails("")
        setIsReportOpen(false)
    }

    const getRoleBadge = (role?: "student" | "professor") => {
        if (!role) return null
        return (
            <Badge variant={role === "professor" ? "default" : "secondary"} className="text-xs">
                {role === "professor" ? "Professor" : "Student"}
            </Badge>
        )
    }

    return (
        <Card className="w-full">
            <CardHeader className="p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                            {post.author.name[0]}
                        </div>
                        <div className="min-w-0">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold truncate">{post.author.name}</h3>
                                {getRoleBadge(post.author.role)}
                            </div>
                            <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                        </div>
                    </div>

                    {/* Report Button */}
                    <Dialog open={isReportOpen} onOpenChange={setIsReportOpen}>
                        <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                                <Flag className="h-4 w-4" />
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Report Post</DialogTitle>
                                <DialogDescription>
                                    Help us understand what's wrong with this post. Your report will be reviewed by our admin team.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="reason">Reason</Label>
                                    <select
                                        id="reason"
                                        value={reportReason}
                                        onChange={(e) => setReportReason(e.target.value)}
                                        className="w-full px-3 py-2 border rounded-md bg-background"
                                    >
                                        <option value="">Select a reason</option>
                                        <option value="spam">Spam</option>
                                        <option value="harassment">Harassment or Bullying</option>
                                        <option value="hate">Hate Speech</option>
                                        <option value="violence">Violence or Dangerous Content</option>
                                        <option value="misinformation">Misinformation</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="details">Additional Details (Optional)</Label>
                                    <Textarea
                                        id="details"
                                        placeholder="Provide more context about why you're reporting this post..."
                                        value={reportDetails}
                                        onChange={(e) => setReportDetails(e.target.value)}
                                        className="min-h-[100px]"
                                    />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button variant="outline" onClick={() => setIsReportOpen(false)}>Cancel</Button>
                                <Button
                                    variant="destructive"
                                    onClick={handleReport}
                                    disabled={!reportReason}
                                    className="bg-red-600 hover:bg-red-700 text-white"
                                >
                                    Submit Report
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0 space-y-4">
                <p className="text-sm md:text-base whitespace-pre-wrap break-words">{post.content}</p>

                {post.image && (
                    <div className="rounded-lg overflow-hidden bg-muted">
                        <img src={post.image} alt="Post content" className="w-full h-auto max-h-[500px] object-cover" />
                    </div>
                )}

                {post.video && (
                    <div className="rounded-lg overflow-hidden bg-black">
                        <video src={post.video} controls className="w-full h-auto max-h-[500px]" />
                    </div>
                )}

                <div className="flex items-center justify-between pt-3 border-t mt-2">
                    <div className="flex gap-4 sm:gap-6">
                        <button
                            onClick={handleLike}
                            className={`flex items-center gap-1.5 text-sm hover:text-primary transition-colors ${isLiked ? 'text-primary' : 'text-muted-foreground'
                                }`}
                        >
                            <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                            <span>{post.likes + (isLiked ? 1 : 0)}</span>
                        </button>
                        <button
                            onClick={() => setShowComments(!showComments)}
                            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            <MessageCircle className="h-5 w-5" />
                            <span>{post.comments.length}</span>
                        </button>
                    </div>
                    <button className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Share2 className="h-5 w-5" />
                        <span className="hidden sm:inline">Share</span>
                    </button>
                </div>

                {showComments && (
                    <div className="space-y-3 pt-3 border-t animate-in slide-in-from-top-2">
                        {post.comments.map((comment) => (
                            <div key={comment.id} className="flex gap-2">
                                <div className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-muted flex items-center justify-center text-xs md:text-sm font-semibold flex-shrink-0">
                                    {comment.author[0]}
                                </div>
                                <div className="flex-1">
                                    <div className="bg-muted/50 rounded-2xl px-3 py-2">
                                        <div className="flex items-center gap-2 mb-1">
                                            <p className="font-semibold text-xs md:text-sm">{comment.author}</p>
                                            {getRoleBadge(comment.role)}
                                        </div>
                                        <p className="text-xs md:text-sm break-words">{comment.content}</p>
                                    </div>
                                    {comment.author === "You" && (
                                        <button
                                            onClick={() => onDeleteComment(post.id, comment.id)}
                                            className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 mt-1 ml-2"
                                        >
                                            <Trash2 className="h-3 w-3" />
                                            Delete
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}

                        <div className="flex gap-2 pt-2">
                            <Input
                                placeholder="Write a comment..."
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleComment()}
                                className="flex-1 h-9 text-sm"
                            />
                            <Button size="icon" className="h-9 w-9 shrink-0" onClick={handleComment} disabled={!commentText.trim()}>
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
