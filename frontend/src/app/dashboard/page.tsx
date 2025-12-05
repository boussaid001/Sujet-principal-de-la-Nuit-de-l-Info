"use client"

import { DashboardShell } from "@/components/dashboard/DashboardShell"
import { CrisisToggle } from "@/components/dashboard/CrisisToggle"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
    Users,
    TrendingUp,
    DollarSign,
    Activity,
    ArrowUpRight,
    ArrowDownRight
} from "lucide-react"

export default function DashboardPage() {
    return (
        <DashboardShell>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                    <div className="flex items-center space-x-2">
                        <Button>Download Report</Button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Reach</CardTitle>
                            <Users className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">2.4M</div>
                            <p className="text-xs text-muted-foreground flex items-center text-green-500">
                                <ArrowUpRight className="h-4 w-4 mr-1" />
                                +12% from last month
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Engagement Rate</CardTitle>
                            <Activity className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">8.2%</div>
                            <p className="text-xs text-muted-foreground flex items-center text-green-500">
                                <ArrowUpRight className="h-4 w-4 mr-1" />
                                +2.1% from last month
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">$45,231</div>
                            <p className="text-xs text-muted-foreground flex items-center text-red-500">
                                <ArrowDownRight className="h-4 w-4 mr-1" />
                                -4% from last month
                            </p>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Active Subs</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">+573</div>
                            <p className="text-xs text-muted-foreground flex items-center text-green-500">
                                <ArrowUpRight className="h-4 w-4 mr-1" />
                                +201 since last hour
                            </p>
                        </CardContent>
                    </Card>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    {/* Crisis Center Widget */}
                    <Card className="col-span-4 lg:col-span-4 border-destructive/20">
                        <CardHeader>
                            <CardTitle className="text-destructive flex items-center gap-2">
                                Crisis Command Center
                            </CardTitle>
                            <CardDescription>
                                Manage emergency protocols and public statements.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <CrisisToggle />

                            <div className="space-y-2">
                                <label className="text-sm font-medium">Draft Official Statement</label>
                                <Textarea
                                    placeholder="Type your official statement here..."
                                    className="min-h-[100px]"
                                />
                                <div className="flex justify-end gap-2">
                                    <Button variant="outline">Save Draft</Button>
                                    <Button variant="destructive">Publish to Dark Site</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Recent Activity */}
                    <Card className="col-span-3 lg:col-span-3">
                        <CardHeader>
                            <CardTitle>Recent Activity</CardTitle>
                            <CardDescription>
                                Latest actions across your platforms.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-8">
                                <div className="flex items-center">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            New Post Published
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            "Behind the scenes at..."
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium text-sm text-muted-foreground">Just now</div>
                                </div>
                                <div className="flex items-center">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            Crisis Mode Test
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            System check completed
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium text-sm text-muted-foreground">2h ago</div>
                                </div>
                                <div className="flex items-center">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none">
                                            Store Update
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            Added 3 new merch items
                                        </p>
                                    </div>
                                    <div className="ml-auto font-medium text-sm text-muted-foreground">5h ago</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardShell>
    )
}
