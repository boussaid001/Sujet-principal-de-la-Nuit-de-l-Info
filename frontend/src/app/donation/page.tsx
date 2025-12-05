"use client"

import { useState } from "react"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Send, Mail, Gift, TrendingUp, Users } from "lucide-react"

export default function DonationPage() {
    const [userPoints] = useState(1250)
    const [donationForm, setDonationForm] = useState({
        recipientEmail: "",
        points: "",
        message: ""
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        const pointsToSend = parseInt(donationForm.points)

        if (pointsToSend > userPoints) {
            alert(`Insufficient points! You only have ${userPoints} points.`)
            return
        }

        console.log("Points sent:", donationForm)
        alert(`Successfully sent ${donationForm.points} points to ${donationForm.recipientEmail}!`)
        setDonationForm({
            recipientEmail: "",
            points: "",
            message: ""
        })
    }

    const quickAmounts = [50, 100, 250, 500, 750, 1000]

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container max-w-5xl mx-auto px-4 md:px-8 py-8">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 mb-4 shadow-lg">
                        <Gift className="h-10 w-10 text-primary" />
                    </div>
                    <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                        Send Points to Others
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Share your points with other users to support their learning journey and help them access premium content.
                    </p>
                    <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                        <Star className="h-4 w-4 text-primary fill-primary" />
                        <span className="text-sm font-semibold">Your Balance: <span className="text-primary">{userPoints} points</span></span>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <Card className="border-primary/20 hover:border-primary/40 transition-colors">
                        <CardHeader>
                            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                                <Users className="h-6 w-6 text-primary" />
                            </div>
                            <CardTitle className="text-lg">Support Students</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                Help fellow students access courses and exclusive content they need for their education.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-primary/20 hover:border-primary/40 transition-colors">
                        <CardHeader>
                            <div className="h-12 w-12 rounded-lg bg-purple-500/10 flex items-center justify-center mb-2">
                                <TrendingUp className="h-6 w-6 text-purple-600" />
                            </div>
                            <CardTitle className="text-lg">Build Community</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                Strengthen our learning community by sharing resources and supporting each other.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-primary/20 hover:border-primary/40 transition-colors">
                        <CardHeader>
                            <div className="h-12 w-12 rounded-lg bg-pink-500/10 flex items-center justify-center mb-2">
                                <Gift className="h-6 w-6 text-pink-600" />
                            </div>
                            <CardTitle className="text-lg">Reward Contributors</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                Appreciate valuable contributions and encourage quality content creation.
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid md:grid-cols-5 gap-8">
                    <Card className="md:col-span-3">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Send className="h-5 w-5 text-primary" />
                                Send Points
                            </CardTitle>
                            <CardDescription>
                                Transfer points to another user via their email address
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Recipient Email Address *</Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="email"
                                            type="email"
                                            placeholder="user@example.com"
                                            value={donationForm.recipientEmail}
                                            onChange={(e) => setDonationForm({ ...donationForm, recipientEmail: e.target.value })}
                                            className="pl-10"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="points">Points Amount *</Label>
                                    <div className="relative">
                                        <Star className="absolute left-3 top-3 h-4 w-4 text-primary fill-primary" />
                                        <Input
                                            id="points"
                                            type="number"
                                            placeholder="Enter amount"
                                            value={donationForm.points}
                                            onChange={(e) => setDonationForm({ ...donationForm, points: e.target.value })}
                                            className="pl-10"
                                            required
                                            min="1"
                                            max={userPoints}
                                        />
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        Maximum: {userPoints} points
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="message">Message (Optional)</Label>
                                    <Textarea
                                        id="message"
                                        placeholder="Add a personal message..."
                                        value={donationForm.message}
                                        onChange={(e) => setDonationForm({ ...donationForm, message: e.target.value })}
                                        className="min-h-[100px]"
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full gap-2 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
                                    size="lg"
                                    disabled={!donationForm.recipientEmail || !donationForm.points || parseInt(donationForm.points) > userPoints}
                                >
                                    <Send className="h-4 w-4" />
                                    Send {donationForm.points || '0'} Points
                                </Button>
                            </form>
                        </CardContent>
                    </Card>

                    <Card className="md:col-span-2">
                        <CardHeader>
                            <CardTitle>Quick Send</CardTitle>
                            <CardDescription>Choose a preset amount</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-3">
                                {quickAmounts.map((amount) => (
                                    <Button
                                        key={amount}
                                        variant="outline"
                                        onClick={() => setDonationForm({ ...donationForm, points: amount.toString() })}
                                        className={`h-20 flex flex-col gap-1 ${parseInt(donationForm.points) === amount ? 'border-primary bg-primary/5' : ''}`}
                                        disabled={amount > userPoints}
                                    >
                                        <Star className="h-5 w-5 text-primary fill-primary" />
                                        <span className="text-lg font-bold">{amount}</span>
                                    </Button>
                                ))}
                            </div>

                            <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                                <h4 className="font-semibold text-sm mb-2">Recent Transactions</h4>
                                <div className="space-y-2 text-xs text-muted-foreground">
                                    <div className="flex justify-between">
                                        <span>Sent to john@example.com</span>
                                        <Badge variant="outline" className="text-xs">-100</Badge>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Received from sarah@example.com</span>
                                        <Badge variant="secondary" className="text-xs">+250</Badge>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-purple-500/5 border border-primary/10 rounded-lg">
                    <div className="flex items-start gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <span className="text-primary text-sm">ℹ️</span>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-1">How It Works</h3>
                            <p className="text-sm text-muted-foreground">
                                Points are transferred instantly to the recipient's account. They'll receive an email notification and can use the points to unlock courses, exclusive content, and other premium features on StarCONNECT.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
