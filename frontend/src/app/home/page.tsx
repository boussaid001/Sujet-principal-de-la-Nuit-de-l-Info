"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/layout/Header"
import { CreatePost, PostCard } from "@/components/feed/PostComponents"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageCircle, Lock, Unlock, Send, Plus } from "lucide-react"

// Example posts data with roles
const initialPosts = [
    {
        id: 1,
        author: {
            name: "Dr. Sarah Johnson",
            avatar: "/avatars/sarah.jpg",
            role: "professor" as const
        },
        content: `Just had the most amazing experience at the tech conference! 🚀

The keynote about AI and the future of web development was absolutely mind-blowing. I've been working in this field for years, but the innovations they showcased today completely changed my perspective on what's possible.

Key takeaways:
• AI-powered code generation is getting scary good
• WebAssembly is finally hitting mainstream
• The future of UI is voice-first

Can't wait to implement some of these ideas in our upcoming projects. The future is here, and it's more exciting than ever! 

#TechConference #AI #WebDevelopment #Innovation`,
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
        likes: 142,
        comments: [
            {
                id: 1,
                author: "Mike Chen",
                content: "This sounds amazing! Which sessions did you find most valuable?",
                role: "student" as const
            },
            {
                id: 2,
                author: "Emma Wilson",
                content: "Thanks for sharing! I've been following the AI developments closely too.",
                role: "student" as const
            }
        ],
        timestamp: "2 hours ago"
    },
    {
        id: 2,
        author: {
            name: "Alex Rodriguez",
            avatar: "/avatars/alex.jpg",
            role: "student" as const
        },
        content: `Building something special... 🎨✨

After months of hard work, I'm excited to share a sneak peek of our new design system. This has been a labor of love, combining modern aesthetics with accessibility and performance.

Every component has been carefully crafted to ensure:
- Maximum accessibility (WCAG 2.1 AAA)
- Lightning-fast performance
- Dark mode support
- Responsive design
- Developer-friendly API

Stay tuned for the official launch next week! 🎉`,
        video: "https://www.w3schools.com/html/mov_bbb.mp4",
        likes: 89,
        comments: [
            {
                id: 1,
                author: "Prof. Lisa Park",
                content: "Can't wait to try it out! The dark mode looks incredible 😍",
                role: "professor" as const
            }
        ],
        timestamp: "5 hours ago"
    },
    {
        id: 3,
        author: {
            name: "David Kim",
            avatar: "/avatars/david.jpg",
            role: "student" as const
        },
        content: `Morning thoughts ☕

Sometimes the best code you write is the code you delete. Spent the last week refactoring our legacy codebase and removed over 10,000 lines of redundant code.

The result? 
- 40% faster build times
- 60% reduction in bundle size
- Improved maintainability
- Happier developers

Remember: Simplicity is the ultimate sophistication. Less is more.`,
        likes: 234,
        comments: [
            {
                id: 1,
                author: "Rachel Green",
                content: "So true! Clean code is happy code 💯",
                role: "student" as const
            },
            {
                id: 2,
                author: "Tom Anderson",
                content: "Great reminder! I need to do this with our project too.",
                role: "student" as const
            },
            {
                id: 3,
                author: "Prof. Nina Patel",
                content: "Those are impressive numbers! Would love to hear more about your refactoring process.",
                role: "professor" as const
            }
        ],
        timestamp: "1 day ago"
    },
    {
        id: 4,
        author: {
            name: "Jennifer Lopez",
            avatar: "/avatars/jennifer.jpg",
            role: "professor" as const
        },
        content: `Check out this beautiful sunset from my hike today! 🌅

Nature never fails to inspire. Sometimes you need to step away from the screen and recharge. These moments of peace help me think more creatively and solve problems I was stuck on.

Work-life balance isn't just a buzzword – it's essential for long-term productivity and happiness.`,
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
        likes: 567,
        comments: [
            {
                id: 1,
                author: "Chris Martin",
                content: "Absolutely stunning! Where was this taken?",
                role: "student" as const
            },
            {
                id: 2,
                author: "Amy Zhang",
                content: "Beautiful reminder to take breaks and enjoy life! 🌟",
                role: "student" as const
            }
        ],
        timestamp: "2 days ago"
    }
]

interface Course {
    _id: string
    title: string
    instructor: string
    description: string
    level: string
    duration: string
    students: number
    rating: number
    image?: string
    category: string
    price: number
}

export default function HomePage() {
    const [posts, setPosts] = useState(initialPosts)
    const [courses, setCourses] = useState<Course[]>([])
    const [loadingCourses, setLoadingCourses] = useState(true)
    const [showChat, setShowChat] = useState(false)
    const [isChatUnlocked, setIsChatUnlocked] = useState(false)
    const [chatCode, setChatCode] = useState("")
    const [chatMessages, setChatMessages] = useState<Array<{ id: number, user: string, message: string }>>([])

    const [newMessage, setNewMessage] = useState("")

    // Fetch courses on mount
    useEffect(() => {
        fetchCourses()
    }, [])

    const fetchCourses = async () => {
        try {
            const response = await fetch("http://localhost:4000/courses")
            const data = await response.json()
            setCourses(data)
        } catch (error) {
            console.error("Error fetching courses:", error)
        } finally {
            setLoadingCourses(false)
        }
    }

    const handleCreatePost = (content: string, media?: { type: 'image' | 'video', url: string }) => {
        const newPost: any = {
            id: posts.length + 1,
            author: {
                name: "You",
                avatar: "/avatars/you.jpg",
                role: "student" as const
            },
            content,
            ...(media?.type === 'image' && { image: media.url }),
            ...(media?.type === 'video' && { video: media.url }),
            likes: 0,
            comments: [],
            timestamp: "Just now"
        }
        setPosts([newPost, ...posts])
    }

    const handleLike = (postId: number) => {
        setPosts(posts.map(post =>
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
        ))
    }

    const handleComment = (postId: number, comment: string) => {
        setPosts(posts.map((post: any) =>
            post.id === postId
                ? {
                    ...post,
                    comments: [
                        ...post.comments,
                        { id: post.comments.length + 1, author: "You", content: comment, role: "student" as const }
                    ]
                }
                : post
        ))
    }

    const handleDeleteComment = (postId: number, commentId: number) => {
        setPosts(posts.map((post: any) =>
            post.id === postId
                ? {
                    ...post,
                    comments: post.comments.filter((comment: any) => comment.id !== commentId)
                }
                : post
        ))
    }

    const handleUnlockChat = async () => {
        if (!chatCode || chatCode.length !== 4) {
            alert("Please enter a valid 4-digit code!")
            return
        }

        try {
            // Get user info
            const user = localStorage.getItem("user")
            const userData = user ? JSON.parse(user) : null
            const userName = userData ? `${userData.firstName} ${userData.lastName}` : "Guest"
            const userId = userData?.id || "guest"

            // Try to join the chat room
            const response = await fetch("http://localhost:4000/chat/join", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    code: chatCode,
                    userName,
                    userId,
                }),
            })

            if (!response.ok) {
                throw new Error("Room not found")
            }

            const data = await response.json()

            // Successfully joined
            setIsChatUnlocked(true)

            // Load existing messages
            if (data.messages && data.messages.length > 0) {
                const formattedMessages = data.messages.map((msg: any, index: number) => ({
                    id: index + 1,
                    user: msg.userName,
                    message: msg.content,
                }))
                setChatMessages(formattedMessages)
            }
        } catch (error) {
            alert("Chat room not found! Please check the code or generate a new one.")
        }
    }

    const handleSendMessage = async () => {
        if (!newMessage.trim() || !chatCode) return

        try {
            // Get user info
            const user = localStorage.getItem("user")
            const userData = user ? JSON.parse(user) : null
            const userName = userData ? `${userData.firstName} ${userData.lastName}` : "Guest"
            const userId = userData?.id || "guest"

            // Send message to backend
            const response = await fetch("http://localhost:4000/chat/message", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    roomCode: chatCode,
                    content: newMessage,
                    userName,
                    userId,
                }),
            })

            if (response.ok) {
                // Add message to local state
                setChatMessages([...chatMessages, {
                    id: chatMessages.length + 1,
                    user: userName,
                    message: newMessage
                }])
                setNewMessage("")
            }
        } catch (error) {
            alert("Error sending message")
        }
    }

    return (
        <div className="min-h-screen bg-background pb-20 md:pb-0">
            <Header />

            <main className="w-full max-w-3xl mx-auto px-4 md:px-8 py-4 md:py-8 space-y-4 md:space-y-6">
                <CreatePost onCreatePost={handleCreatePost} />

                {posts.map((post) => (
                    <PostCard
                        key={post.id}
                        post={post}
                        onLike={handleLike}
                        onComment={handleComment}
                        onDeleteComment={handleDeleteComment}
                    />
                ))}
                {/* Courses Section */}
                <div className="mt-12 pt-8 border-t">
                    <h2 className="text-2xl font-bold mb-6">📚 Trending Courses</h2>

                    {loadingCourses ? (
                        <div className="text-center py-8">
                            <p className="text-muted-foreground">Loading courses...</p>
                        </div>
                    ) : courses.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-muted-foreground">No courses available</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {courses.slice(0, 6).map((course) => (
                                <div key={course._id} className="bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                                    {course.image && (
                                        <img
                                            src={course.image}
                                            alt={course.title}
                                            className="w-full h-48 object-cover"
                                        />
                                    )}
                                    <div className="p-4">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                                                {course.level}
                                            </span>
                                            <span className="text-sm font-semibold">
                                                ⭐ {course.price}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{course.title}</h3>
                                        <p className="text-sm text-muted-foreground mb-3">by {course.instructor}</p>
                                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                                            {course.description}
                                        </p>
                                        <div className="flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-1">
                                                <span>⭐</span>
                                                <span className="font-medium">{course.rating}</span>
                                            </div>
                                            <span className="text-muted-foreground">
                                                {course.students.toLocaleString()} students
                                            </span>
                                        </div>
                                        <div className="mt-3 text-xs text-muted-foreground">
                                            ⏱️ {course.duration}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Chat Button - Hidden */}
            <button
                onClick={() => setShowChat(!showChat)}
                className="hidden fixed bottom-6 right-6 h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all hover:scale-110 flex items-center justify-center z-50"
                aria-label="Open chat"
            >
                <MessageCircle className="h-6 w-6 md:h-7 md:w-7" strokeWidth={2} />
            </button>

            {/* Enhanced Chat Panel */}
            {showChat && (
                <div className="fixed bottom-24 right-4 left-4 md:left-auto md:right-6 md:w-96 h-[500px] bg-background border rounded-lg shadow-xl flex flex-col z-50 animate-in slide-in-from-bottom-5">
                    <div className="flex items-center justify-between p-4 border-b bg-primary text-primary-foreground rounded-t-lg">
                        <h3 className="font-semibold flex items-center gap-2">
                            {isChatUnlocked ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                            Chat Room
                        </h3>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => {
                                    setIsChatUnlocked(false)
                                    setChatCode("")
                                }}
                                className="h-8 w-8 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                                title="Join/Create Chat"
                            >
                                <Plus className="h-4 w-4" />
                            </button>
                            <button onClick={() => setShowChat(false)} className="hover:opacity-80">
                                ✕
                            </button>
                        </div>
                    </div>

                    {!isChatUnlocked ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-4">
                            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                                <Lock className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <div className="text-center">
                                <p className="font-semibold mb-2">Join the Conversation</p>
                            </div>

                            {/* Generate Code Button - Primary Action */}
                            <Button
                                onClick={async () => {
                                    try {
                                        // Get user info
                                        const user = localStorage.getItem("user")
                                        const userData = user ? JSON.parse(user) : null
                                        const userName = userData ? `${userData.firstName} ${userData.lastName}` : "Guest"
                                        const userId = userData?.id || "guest"

                                        // Create chat room via API
                                        const response = await fetch("http://localhost:4000/chat/create", {
                                            method: "POST",
                                            headers: {
                                                "Content-Type": "application/json",
                                            },
                                            body: JSON.stringify({
                                                creatorName: userName,
                                                userId,
                                            }),
                                        })

                                        if (!response.ok) {
                                            throw new Error("Failed to create room")
                                        }

                                        const data = await response.json()

                                        // Set the code and unlock chat
                                        setChatCode(data.code)
                                        setIsChatUnlocked(true)
                                        alert(`Chat room created! Code: ${data.code}\nShare this code with others to invite them.`)
                                    } catch (error) {
                                        alert("Error creating chat room. Please try again.")
                                    }
                                }}
                                className="w-full gap-2"
                                size="lg"
                            >
                                <MessageCircle className="h-5 w-5" />
                                Generate Code
                            </Button>

                            <div className="relative w-full">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-background px-2 text-muted-foreground">
                                        Or enter existing code
                                    </span>
                                </div>
                            </div>

                            {/* Enter Code Input */}
                            <div className="flex w-full gap-2">
                                <Input
                                    type="text"
                                    placeholder="Enter 4-digit code"
                                    value={chatCode}
                                    onChange={(e) => setChatCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                    onKeyPress={(e) => e.key === 'Enter' && handleUnlockChat()}
                                    className="text-center font-mono text-lg tracking-widest"
                                    maxLength={4}
                                />
                                <Button onClick={handleUnlockChat} variant="outline">Join</Button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="flex-1 p-4 overflow-y-auto space-y-3">
                                {chatMessages.map((msg) => (
                                    <div key={msg.id} className={`flex ${msg.user === "You" ? "justify-end" : "justify-start"}`}>
                                        <div className={`max-w-[80%] ${msg.user === "You" ? "bg-primary text-primary-foreground" : "bg-muted"} rounded-lg px-3 py-2`}>
                                            <p className="text-xs font-semibold mb-1">{msg.user}</p>
                                            <p className="text-sm">{msg.message}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-4 border-t">
                                <div className="flex gap-2">
                                    <Input
                                        type="text"
                                        placeholder="Type a message..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                                        className="text-sm"
                                    />
                                    <Button size="icon" className="shrink-0" onClick={handleSendMessage} disabled={!newMessage.trim()}>
                                        <Send className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
