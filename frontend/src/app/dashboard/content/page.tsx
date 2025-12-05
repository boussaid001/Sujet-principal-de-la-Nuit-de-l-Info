"use client"

import { DashboardShell } from "@/components/dashboard/DashboardShell"
import { ContentTable } from "@/components/dashboard/ContentTable"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus } from "lucide-react"

// Mock data
const posts = [
    {
        id: "1",
        title: "Behind the scenes at the Tech Conference",
        status: "published" as const,
        views: 12543,
        likes: 142,
        date: "2024-03-15",
    },
    {
        id: "2",
        title: "My new design system reveal",
        status: "published" as const,
        views: 8432,
        likes: 89,
        date: "2024-03-14",
    },
    {
        id: "3",
        title: "Why I switched to Next.js",
        status: "draft" as const,
        views: 0,
        likes: 0,
        date: "2024-03-16",
    },
    {
        id: "4",
        title: "Upcoming Merch Drop - Sneak Peek",
        status: "scheduled" as const,
        views: 0,
        likes: 0,
        date: "2024-03-20",
    },
    {
        id: "5",
        title: "Q&A Session Highlights",
        status: "published" as const,
        views: 5621,
        likes: 234,
        date: "2024-03-10",
    },
]

export default function ContentPage() {
    return (
        <DashboardShell>
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight">Content</h2>
                        <p className="text-muted-foreground">
                            Manage your posts, articles, and media.
                        </p>
                    </div>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Create New
                    </Button>
                </div>

                <Tabs defaultValue="all" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="all">All Content</TabsTrigger>
                        <TabsTrigger value="published">Published</TabsTrigger>
                        <TabsTrigger value="draft">Drafts</TabsTrigger>
                        <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
                    </TabsList>
                    <TabsContent value="all" className="space-y-4">
                        <ContentTable data={posts} />
                    </TabsContent>
                    <TabsContent value="published" className="space-y-4">
                        <ContentTable data={posts.filter((post) => post.status === "published")} />
                    </TabsContent>
                    <TabsContent value="draft" className="space-y-4">
                        <ContentTable data={posts.filter((post) => post.status === "draft")} />
                    </TabsContent>
                    <TabsContent value="scheduled" className="space-y-4">
                        <ContentTable data={posts.filter((post) => post.status === "scheduled")} />
                    </TabsContent>
                </Tabs>
            </div>
        </DashboardShell>
    )
}
