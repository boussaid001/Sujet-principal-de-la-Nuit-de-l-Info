"use client"

import { useState, useEffect, useRef } from "react"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Plus, LogIn, Send, Copy, Check, X, Lock, RefreshCw } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"

interface Message {
    _id: string
    userName: string
    content: string
    createdAt: string
}

interface ChatRoom {
    code: string
    messages: Message[]
}

export default function ChatPage() {
    const [userRooms, setUserRooms] = useState<ChatRoom[]>([])
    const [activeRoom, setActiveRoom] = useState<string | null>(null)
    const [joinCode, setJoinCode] = useState("")
    const [userName, setUserName] = useState("")
    const [newMessage, setNewMessage] = useState("")
    const [copied, setCopied] = useState(false)
    const [showJoinDialog, setShowJoinDialog] = useState(false)
    const [generatedCode, setGeneratedCode] = useState("")
    const [isGenerating, setIsGenerating] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // Get user name from localStorage
        const user = localStorage.getItem("user")
        if (user) {
            const userData = JSON.parse(user)
            setUserName(`${userData.firstName} ${userData.lastName}`)
        }
    }, [])

    useEffect(() => {
        if (activeRoom) {
            // Poll for new messages every 2 seconds
            const interval = setInterval(() => fetchMessages(activeRoom), 2000)
            return () => clearInterval(interval)
        }
    }, [activeRoom])

    useEffect(() => {
        scrollToBottom()
    }, [userRooms, activeRoom])

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    const fetchMessages = async (roomCode: string) => {
        try {
            const response = await fetch(`http://localhost:4000/chat/messages/${roomCode}`)
            const data = await response.json()

            setUserRooms(prev => prev.map(room =>
                room.code === roomCode ? { ...room, messages: data } : room
            ))
        } catch (error) {
            console.error("Error fetching messages:", error)
        }
    }

    const handleGenerateCode = async () => {
        if (!userName) {
            alert("Please login first!")
            return
        }

        setIsGenerating(true)

        try {
            const response = await fetch("http://localhost:4000/chat/create", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    creatorName: userName,
                    userId: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!).id : "guest",
                }),
            })

            const data = await response.json()
            setGeneratedCode(data.code)
            const newRoom: ChatRoom = { code: data.code, messages: [] }
            setUserRooms([...userRooms, newRoom])
            setActiveRoom(data.code)
            setShowJoinDialog(false)
        } catch (error) {
            alert("Error creating chat room")
        } finally {
            setIsGenerating(false)
        }
    }

    const handleJoinWithCode = async () => {
        if (!userName) {
            alert("Please login first!")
            return
        }

        if (!joinCode || joinCode.length !== 4) {
            alert("Please enter a valid 4-digit code!")
            return
        }

        // Check if already in this room
        if (userRooms.some(room => room.code === joinCode)) {
            setActiveRoom(joinCode)
            setShowJoinDialog(false)
            setJoinCode("")
            return
        }

        try {
            const response = await fetch("http://localhost:4000/chat/join", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    code: joinCode,
                    userName,
                    userId: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!).id : "guest",
                }),
            })

            if (!response.ok) {
                throw new Error("Room not found")
            }

            const data = await response.json()
            const newRoom: ChatRoom = { code: data.code, messages: data.messages || [] }
            setUserRooms([...userRooms, newRoom])
            setActiveRoom(data.code)
            setShowJoinDialog(false)
            setJoinCode("")
        } catch (error) {
            alert("Chat room not found!")
        }
    }

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!newMessage.trim() || !activeRoom) return

        try {
            const response = await fetch("http://localhost:4000/chat/message", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    roomCode: activeRoom,
                    content: newMessage,
                    userName,
                    userId: localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")!).id : "guest",
                }),
            })

            if (response.ok) {
                setNewMessage("")
                fetchMessages(activeRoom)
            }
        } catch (error) {
            alert("Error sending message")
        }
    }

    const copyRoomCode = (code: string) => {
        navigator.clipboard.writeText(code)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const leaveRoom = (code: string) => {
        setUserRooms(prev => prev.filter(room => room.code !== code))
        if (activeRoom === code) {
            setActiveRoom(userRooms.length > 1 ? userRooms[0].code : null)
        }
    }

    const activeRoomData = userRooms.find(room => room.code === activeRoom)

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
                    {/* Sidebar - Room List */}
                    <div className="col-span-12 md:col-span-3 space-y-4">
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg">Your Chats</CardTitle>
                                <CardDescription>Manage your conversations</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <Button onClick={() => setShowJoinDialog(true)} className="w-full gap-2" size="sm">
                                    <Plus className="h-4 w-4" />
                                    Join or Create Chat
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Room List */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-sm">Active Chats ({userRooms.length})</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2 max-h-[400px] overflow-y-auto">
                                {userRooms.length === 0 ? (
                                    <p className="text-sm text-muted-foreground text-center py-4">
                                        No active chats
                                    </p>
                                ) : (
                                    userRooms.map((room) => (
                                        <div
                                            key={room.code}
                                            className={`p-3 rounded-lg border cursor-pointer transition-colors ${activeRoom === room.code
                                                ? "bg-primary/10 border-primary"
                                                : "hover:bg-muted"
                                                }`}
                                            onClick={() => setActiveRoom(room.code)}
                                        >
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <MessageCircle className="h-4 w-4" />
                                                    <span className="font-mono font-bold">{room.code}</span>
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-6 w-6 p-0"
                                                    onClick={(e) => {
                                                        e.stopPropagation()
                                                        leaveRoom(room.code)
                                                    }}
                                                >
                                                    <X className="h-3 w-3" />
                                                </Button>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1">
                                                {room.messages.length} messages
                                            </p>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Chat Area */}
                    <div className="col-span-12 md:col-span-9">
                        {!activeRoom ? (
                            <Card className="h-full flex items-center justify-center bg-gradient-to-br from-background to-muted/20">
                                <CardContent className="text-center space-y-6 max-w-md">
                                    <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                                        <Lock className="h-12 w-12 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-3">Join the Conversation</h3>
                                        <p className="text-muted-foreground mb-6">
                                            Generate a code to create your own chat room or enter an existing code to join
                                        </p>
                                        <div className="space-y-3">
                                            <Button
                                                onClick={handleGenerateCode}
                                                className="w-full gap-2"
                                                size="lg"
                                                disabled={isGenerating}
                                            >
                                                {isGenerating ? (
                                                    <>
                                                        <RefreshCw className="h-5 w-5 animate-spin" />
                                                        Generating...
                                                    </>
                                                ) : (
                                                    <>
                                                        <RefreshCw className="h-5 w-5" />
                                                        Generate Code
                                                    </>
                                                )}
                                            </Button>
                                            <Button
                                                onClick={() => setShowJoinDialog(true)}
                                                variant="outline"
                                                className="w-full gap-2"
                                                size="lg"
                                            >
                                                <LogIn className="h-5 w-5" />
                                                Enter Code
                                            </Button>
                                        </div>
                                    </div>

                                    {generatedCode && (
                                        <div className="mt-6 p-4 bg-primary/10 rounded-lg border-2 border-primary/20">
                                            <p className="text-sm text-muted-foreground mb-2">Your chat code:</p>
                                            <div className="flex items-center justify-center gap-3">
                                                <span className="text-3xl font-mono font-bold text-primary tracking-widest">
                                                    {generatedCode}
                                                </span>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => copyRoomCode(generatedCode)}
                                                    className="gap-2"
                                                >
                                                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                                </Button>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-2">
                                                Share this code with others to invite them
                                            </p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ) : (
                            <Card className="h-full flex flex-col">
                                {/* Chat Header */}
                                <CardHeader className="border-b">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <MessageCircle className="h-5 w-5 text-primary" />
                                            <div>
                                                <CardTitle className="text-lg">Chat Room</CardTitle>
                                                <CardDescription>Code: {activeRoom}</CardDescription>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Badge variant="outline" className="text-lg px-4 py-2 font-mono font-bold">
                                                {activeRoom}
                                            </Badge>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => copyRoomCode(activeRoom)}
                                                className="gap-2"
                                            >
                                                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>

                                {/* Messages */}
                                <CardContent className="flex-1 overflow-y-auto p-4 space-y-3">
                                    {activeRoomData && activeRoomData.messages.length === 0 ? (
                                        <div className="flex items-center justify-center h-full text-muted-foreground">
                                            <p>No messages yet. Start the conversation!</p>
                                        </div>
                                    ) : (
                                        activeRoomData?.messages.map((message) => (
                                            <div
                                                key={message._id}
                                                className={`flex ${message.userName === userName ? "justify-end" : "justify-start"}`}
                                            >
                                                <div
                                                    className={`max-w-[70%] rounded-lg px-4 py-2 ${message.userName === userName
                                                        ? "bg-primary text-primary-foreground"
                                                        : "bg-muted"
                                                        }`}
                                                >
                                                    <p className="text-xs font-semibold mb-1">{message.userName}</p>
                                                    <p className="text-sm">{message.content}</p>
                                                    <p className="text-xs opacity-70 mt-1">
                                                        {new Date(message.createdAt).toLocaleTimeString()}
                                                    </p>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                    <div ref={messagesEndRef} />
                                </CardContent>

                                {/* Message Input */}
                                <form onSubmit={handleSendMessage} className="p-4 border-t">
                                    <div className="flex gap-2">
                                        <Input
                                            placeholder="Type your message..."
                                            value={newMessage}
                                            onChange={(e) => setNewMessage(e.target.value)}
                                            className="flex-1"
                                        />
                                        <Button type="submit" className="gap-2">
                                            <Send className="h-4 w-4" />
                                            Send
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        )}
                    </div>
                </div>
            </main>

            {/* Join Dialog */}
            <Dialog open={showJoinDialog} onOpenChange={setShowJoinDialog}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Lock className="h-5 w-5" />
                            Chat Room
                        </DialogTitle>
                        <DialogDescription>
                            Join the Conversation
                        </DialogDescription>
                    </DialogHeader>

                    <div className="space-y-4 py-4">
                        {/* Generate Code Button - Primary Action */}
                        <Button
                            onClick={async () => {
                                setShowJoinDialog(false)
                                await handleGenerateCode()
                            }}
                            className="w-full gap-2"
                            size="lg"
                            disabled={isGenerating}
                        >
                            {isGenerating ? (
                                <>
                                    <RefreshCw className="h-5 w-5 animate-spin" />
                                    Generating Code...
                                </>
                            ) : (
                                <>
                                    <RefreshCw className="h-5 w-5" />
                                    Generate Code
                                </>
                            )}
                        </Button>

                        <div className="relative">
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
                        <div className="space-y-2">
                            <Input
                                id="joinCode"
                                placeholder="Enter 4-digit code"
                                value={joinCode}
                                onChange={(e) => setJoinCode(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                maxLength={4}
                                className="text-center text-2xl font-mono tracking-widest"
                            />
                        </div>

                        <Button
                            onClick={handleJoinWithCode}
                            variant="outline"
                            className="w-full"
                            size="lg"
                            disabled={joinCode.length !== 4}
                        >
                            Join
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    )
}
