"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ModeToggle } from "@/components/mode-toggle"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { ArrowDownToLine, ArrowUpFromLine, LogOut } from "lucide-react"

export function Header() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [userPoints, setUserPoints] = useState(1250)
    const [depositAmount, setDepositAmount] = useState("")
    const [withdrawAmount, setWithdrawAmount] = useState("")
    const [isDepositOpen, setIsDepositOpen] = useState(false)
    const [isWithdrawOpen, setIsWithdrawOpen] = useState(false)

    useEffect(() => {
        // Check if user is logged in
        const token = localStorage.getItem("access_token")
        setIsLoggedIn(!!token)
    }, [])

    const handleDeposit = () => {
        const amount = parseInt(depositAmount)
        if (amount > 0) {
            setUserPoints(userPoints + amount)
            alert(`Successfully deposited $${amount} (${amount} points)!`)
            setDepositAmount("")
            setIsDepositOpen(false)
        }
    }

    const handleWithdraw = () => {
        const amount = parseInt(withdrawAmount)
        if (amount > 0 && amount <= userPoints) {
            setUserPoints(userPoints - amount)
            alert(`Successfully withdrew $${amount} (${amount} points)!`)
            setWithdrawAmount("")
            setIsWithdrawOpen(false)
        } else if (amount > userPoints) {
            alert("Insufficient points!")
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("access_token")
        localStorage.removeItem("user")
        window.location.href = "/"
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-gradient-to-r from-background via-background to-background backdrop-blur-xl supports-[backdrop-filter]:bg-background/80 shadow-sm">
            <div className="container flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="font-bold text-2xl bg-gradient-to-r from-primary via-purple-600 to-pink-600 bg-clip-text text-transparent">
                        StarCONNECT
                    </span>
                </Link>

                {isLoggedIn && (
                    <>
                        <nav className="hidden md:flex items-center space-x-1">
                            <Link
                                href="/home"
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary text-foreground/70 hover:text-foreground"
                            >
                                Feed
                            </Link>
                            <Link
                                href="/chat"
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary text-foreground/70 hover:text-foreground"
                            >
                                Chat
                            </Link>
                            <Link
                                href="/courses"
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary text-foreground/70 hover:text-foreground"
                            >
                                Courses
                            </Link>
                            <Link
                                href="/exclusive"
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary text-foreground/70 hover:text-foreground"
                            >
                                Exclusive
                            </Link>
                            <Link
                                href="/donation"
                                className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-primary/10 hover:text-primary text-foreground/70 hover:text-foreground"
                            >
                                Send Points
                            </Link>
                        </nav>

                        <div className="flex items-center gap-2">
                            {/* Deposit Button */}
                            <Dialog open={isDepositOpen} onOpenChange={setIsDepositOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm" className="gap-2 hidden sm:flex">
                                        <ArrowDownToLine className="h-4 w-4 text-green-600" />
                                        <span className="hidden lg:inline">Deposit</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Deposit Funds</DialogTitle>
                                        <DialogDescription>
                                            Convert dollars to points. 1 Dollar = 1 Point
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="deposit-amount">Amount (USD)</Label>
                                            <Input
                                                id="deposit-amount"
                                                type="number"
                                                placeholder="Enter amount in dollars"
                                                value={depositAmount}
                                                onChange={(e) => setDepositAmount(e.target.value)}
                                                min="1"
                                            />
                                            {depositAmount && (
                                                <p className="text-sm text-muted-foreground">
                                                    You will receive: <span className="font-semibold text-primary">{depositAmount} points</span>
                                                </p>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-4 gap-2">
                                            {[10, 25, 50, 100].map((amount) => (
                                                <Button
                                                    key={amount}
                                                    variant="outline"
                                                    onClick={() => setDepositAmount(amount.toString())}
                                                    className="text-sm"
                                                >
                                                    ${amount}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setIsDepositOpen(false)}>Cancel</Button>
                                        <Button
                                            onClick={handleDeposit}
                                            disabled={!depositAmount || parseInt(depositAmount) <= 0}
                                            className="bg-green-600 hover:bg-green-700 text-white"
                                        >
                                            Deposit ${depositAmount || 0}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>

                            {/* Withdraw Button */}
                            <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="outline" size="sm" className="gap-2 hidden sm:flex">
                                        <ArrowUpFromLine className="h-4 w-4 text-red-600" />
                                        <span className="hidden lg:inline">Withdraw</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Withdraw Funds</DialogTitle>
                                        <DialogDescription>
                                            Convert points to dollars. 1 Point = 1 Dollar
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4 py-4">
                                        <div className="p-3 bg-muted rounded-lg">
                                            <p className="text-sm text-muted-foreground">Available Balance</p>
                                            <p className="text-2xl font-bold text-primary">{userPoints} points (${userPoints})</p>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="withdraw-amount">Amount (USD)</Label>
                                            <Input
                                                id="withdraw-amount"
                                                type="number"
                                                placeholder="Enter amount in dollars"
                                                value={withdrawAmount}
                                                onChange={(e) => setWithdrawAmount(e.target.value)}
                                                min="1"
                                                max={userPoints}
                                            />
                                            {withdrawAmount && (
                                                <p className="text-sm text-muted-foreground">
                                                    Points deducted: <span className="font-semibold text-red-600">{withdrawAmount} points</span>
                                                </p>
                                            )}
                                        </div>
                                        <div className="grid grid-cols-4 gap-2">
                                            {[10, 25, 50, 100].map((amount) => (
                                                <Button
                                                    key={amount}
                                                    variant="outline"
                                                    onClick={() => setWithdrawAmount(amount.toString())}
                                                    disabled={amount > userPoints}
                                                    className="text-sm"
                                                >
                                                    ${amount}
                                                </Button>
                                            ))}
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button variant="outline" onClick={() => setIsWithdrawOpen(false)}>Cancel</Button>
                                        <Button
                                            onClick={handleWithdraw}
                                            disabled={!withdrawAmount || parseInt(withdrawAmount) <= 0 || parseInt(withdrawAmount) > userPoints}
                                            className="bg-red-600 hover:bg-red-700 text-white"
                                        >
                                            Withdraw ${withdrawAmount || 0}
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>

                            {/* Points Display */}
                            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 shadow-sm hover:shadow-md transition-shadow">
                                <span className="text-sm font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                                    ⭐ {userPoints}
                                </span>
                            </div>

                            {/* Logout Button */}
                            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
                                <LogOut className="h-4 w-4" />
                                <span className="hidden lg:inline">Logout</span>
                            </Button>

                            <ModeToggle />
                        </div>
                    </>
                )}

                {!isLoggedIn && (
                    <div className="flex items-center gap-4">
                        <ModeToggle />
                    </div>
                )}
            </div>
        </header>
    )
}
