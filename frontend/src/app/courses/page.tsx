"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/layout/Header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Plus, Search, BookOpen, Users, Clock, Star } from "lucide-react"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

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
    isActive: boolean
}

export default function CoursesPage() {
    const [courses, setCourses] = useState<Course[]>([])
    const [loading, setLoading] = useState(true)
    const [searchTerm, setSearchTerm] = useState("")
    const [selectedCategory, setSelectedCategory] = useState("all")
    const [selectedLevel, setSelectedLevel] = useState("all")
    const [showCreateDialog, setShowCreateDialog] = useState(false)

    // Form state for creating course
    const [formData, setFormData] = useState({
        title: "",
        instructor: "",
        description: "",
        level: "beginner",
        duration: "",
        students: 0,
        rating: 0,
        image: "",
        category: "",
        price: 0
    })

    useEffect(() => {
        fetchCourses()
    }, [selectedCategory, selectedLevel, searchTerm])

    const fetchCourses = async () => {
        try {
            setLoading(true)
            let url = "http://localhost:4000/courses?"

            if (selectedCategory !== "all") {
                url += `category=${selectedCategory}&`
            }
            if (selectedLevel !== "all") {
                url += `level=${selectedLevel}&`
            }
            if (searchTerm) {
                url += `search=${searchTerm}&`
            }

            const response = await fetch(url)
            const data = await response.json()
            setCourses(data)
        } catch (error) {
            console.error("Error fetching courses:", error)
            alert("Error loading courses")
        } finally {
            setLoading(false)
        }
    }

    const handleCreateCourse = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const response = await fetch("http://localhost:4000/courses", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            })

            if (!response.ok) {
                throw new Error("Failed to create course")
            }

            const newCourse = await response.json()
            setCourses([newCourse, ...courses])
            setShowCreateDialog(false)

            // Reset form
            setFormData({
                title: "",
                instructor: "",
                description: "",
                level: "beginner",
                duration: "",
                students: 0,
                rating: 0,
                image: "",
                category: "",
                price: 0
            })

            alert("Course created successfully!")
        } catch (error) {
            console.error("Error creating course:", error)
            alert("Error creating course. Please try again.")
        }
    }

    const categories = Array.from(new Set(courses.map(c => c.category)))

    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="container max-w-7xl mx-auto px-4 md:px-8 py-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold mb-2">📚 All Courses</h1>
                        <p className="text-muted-foreground">
                            {courses.length} courses available
                        </p>
                    </div>

                    <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
                        <DialogTrigger asChild>
                            <Button className="gap-2">
                                <Plus className="h-4 w-4" />
                                Create Course
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                            <DialogHeader>
                                <DialogTitle>Create New Course</DialogTitle>
                                <DialogDescription>
                                    Add a new course to the platform
                                </DialogDescription>
                            </DialogHeader>

                            <form onSubmit={handleCreateCourse} className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="col-span-2">
                                        <Label htmlFor="title">Course Title *</Label>
                                        <Input
                                            id="title"
                                            value={formData.title}
                                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="instructor">Instructor *</Label>
                                        <Input
                                            id="instructor"
                                            value={formData.instructor}
                                            onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="category">Category *</Label>
                                        <Input
                                            id="category"
                                            value={formData.category}
                                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div className="col-span-2">
                                        <Label htmlFor="description">Description *</Label>
                                        <textarea
                                            id="description"
                                            value={formData.description}
                                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                            className="w-full min-h-[100px] px-3 py-2 border rounded-md"
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="level">Level *</Label>
                                        <select
                                            id="level"
                                            value={formData.level}
                                            onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                                            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            <option value="beginner">Beginner</option>
                                            <option value="intermediate">Intermediate</option>
                                            <option value="advanced">Advanced</option>
                                        </select>
                                    </div>

                                    <div>
                                        <Label htmlFor="duration">Duration *</Label>
                                        <Input
                                            id="duration"
                                            placeholder="e.g., 40 hours"
                                            value={formData.duration}
                                            onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="price">Price (Points) *</Label>
                                        <Input
                                            id="price"
                                            type="number"
                                            step="1"
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) })}
                                            required
                                            placeholder="e.g., 500"
                                        />
                                    </div>

                                    <div>
                                        <Label htmlFor="rating">Rating (0-5)</Label>
                                        <Input
                                            id="rating"
                                            type="number"
                                            step="0.1"
                                            min="0"
                                            max="5"
                                            value={formData.rating}
                                            onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) })}
                                        />
                                    </div>

                                    <div className="col-span-2">
                                        <Label htmlFor="image">Image URL</Label>
                                        <Input
                                            id="image"
                                            type="url"
                                            placeholder="https://example.com/image.jpg"
                                            value={formData.image}
                                            onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="flex gap-2 justify-end">
                                    <Button type="button" variant="outline" onClick={() => setShowCreateDialog(false)}>
                                        Cancel
                                    </Button>
                                    <Button type="submit">Create Course</Button>
                                </div>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Filters */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </div>

                    <Select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full md:w-[200px]"
                    >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </Select>

                    <Select
                        value={selectedLevel}
                        onChange={(e) => setSelectedLevel(e.target.value)}
                        className="w-full md:w-[200px]"
                    >
                        <option value="all">All Levels</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </Select>
                </div>

                {/* Courses Grid */}
                {loading ? (
                    <div className="text-center py-12">
                        <p className="text-muted-foreground">Loading courses...</p>
                    </div>
                ) : courses.length === 0 ? (
                    <div className="text-center py-12">
                        <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                        <p className="text-muted-foreground">No courses found</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {courses.map((course) => (
                            <Card key={course._id} className="overflow-hidden hover:shadow-lg transition-shadow">
                                {course.image && (
                                    <img
                                        src={course.image}
                                        alt={course.title}
                                        className="w-full h-48 object-cover"
                                    />
                                )}
                                <CardHeader>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full capitalize">
                                            {course.level}
                                        </span>
                                        <span className="text-lg font-bold text-primary">
                                            ⭐ {course.price}
                                        </span>
                                    </div>
                                    <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                                    <CardDescription>by {course.instructor}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                                        {course.description}
                                    </p>

                                    <div className="space-y-2 text-sm">
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                            <span className="font-medium">{course.rating}</span>
                                            <span>•</span>
                                            <Users className="h-4 w-4" />
                                            <span>{course.students.toLocaleString()} students</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-muted-foreground">
                                            <Clock className="h-4 w-4" />
                                            <span>{course.duration}</span>
                                            <span>•</span>
                                            <span className="text-xs px-2 py-0.5 bg-muted rounded">
                                                {course.category}
                                            </span>
                                        </div>
                                    </div>

                                    <Button className="w-full mt-4">
                                        Enroll Now
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </main>
        </div>
    )
}
