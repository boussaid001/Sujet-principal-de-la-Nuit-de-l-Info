import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LoginForm } from "@/components/auth/LoginForm";
import { RegisterForm } from "@/components/auth/RegisterForm";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Sparkles,
    Share2,
    ShoppingBag,
    BarChart3,
    Shield,
    Zap,
    CheckCircle2,
    Globe,
    DollarSign,
    Users
} from "lucide-react";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">
                {/* Hero Section */}
                <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-40 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
                    <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

                    <div className="container relative px-4 md:px-6">
                        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
                            <div className="flex flex-col justify-center space-y-4">
                                <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm w-fit bg-background/50 backdrop-blur">
                                    <Sparkles className="mr-2 h-4 w-4 text-primary" />
                                    Your Platform, Your Rules
                                </div>
                                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                                    Take Control of Your
                                    <span className="block bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
                                        Digital Presence
                                    </span>
                                </h1>
                                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                    Stop relying on social platforms that control your reach, monetization, and data.
                                    Build your own hub with <strong>StarConnect</strong> - the headless CMS designed for influencers, celebrities, and public figures.
                                </p>
                                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                                    <Button size="lg" className="gap-2">
                                        Get Started <Zap className="h-4 w-4" />
                                    </Button>
                                    <Button size="lg" variant="outline">
                                        Watch Demo
                                    </Button>
                                </div>
                            </div>

                            <div className="flex justify-center">
                                <div className="w-full max-w-md">
                                    <Tabs defaultValue="login" className="w-full">
                                        <TabsList className="grid w-full grid-cols-2">
                                            <TabsTrigger value="login">Login</TabsTrigger>
                                            <TabsTrigger value="register">Register</TabsTrigger>
                                        </TabsList>
                                        <TabsContent value="login">
                                            <LoginForm />
                                        </TabsContent>
                                        <TabsContent value="register">
                                            <RegisterForm />
                                        </TabsContent>
                                    </Tabs>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Problem Statement */}
                <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                                    The Problem with Social Platforms
                                </h2>
                                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    Relying solely on Instagram, TikTok, X, and other platforms creates serious limitations for your personal brand
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 mt-12 md:grid-cols-2">
                            <Card className="border-destructive/50">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <BarChart3 className="h-5 w-5 text-destructive" />
                                        Algorithm Control
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                        Platform algorithms dictate who sees your content, limiting your reach and forcing you to play by their rules
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="border-destructive/50">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <DollarSign className="h-5 w-5 text-destructive" />
                                        Limited Monetization
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                        High commission fees and restrictions on direct monetization prevent you from maximizing your earnings
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="border-destructive/50">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Shield className="h-5 w-5 text-destructive" />
                                        Crisis Communication
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                        During critical moments, you don't have full control over your messaging or the ability to communicate directly
                                    </p>
                                </CardContent>
                            </Card>
                            <Card className="border-destructive/50">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Users className="h-5 w-5 text-destructive" />
                                        Fragmented Audience
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground">
                                        Your audience and analytics are scattered across multiple platforms with no unified view
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="w-full py-12 md:py-24 lg:py-32">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                                    The StarConnect Solution
                                </h2>
                                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                                    A complete headless CMS platform that puts you back in control of your digital empire
                                </p>
                            </div>
                        </div>
                        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 mt-12 md:grid-cols-2 lg:grid-cols-3">
                            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CardHeader>
                                    <div className="p-2 bg-primary/10 rounded-lg w-fit mb-2">
                                        <Sparkles className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle>Centralized Content Management</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Advanced content editor for storytelling
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            High-res photo/video galleries
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Blog and long-form content
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CardHeader>
                                    <div className="p-2 bg-primary/10 rounded-lg w-fit mb-2">
                                        <Share2 className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle>Social Integration</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Auto-syndication to social platforms
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Unified activity feed
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            API integration with X, Facebook, Instagram
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CardHeader>
                                    <div className="p-2 bg-primary/10 rounded-lg w-fit mb-2">
                                        <ShoppingBag className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle>Monetization & E-commerce</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Integrated online store
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Premium content subscriptions
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Direct donations and VIP access
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CardHeader>
                                    <div className="p-2 bg-primary/10 rounded-lg w-fit mb-2">
                                        <BarChart3 className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle>Engagement & Analytics</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Advanced newsletter system
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Audience segmentation
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Proprietary behavioral analytics
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CardHeader>
                                    <div className="p-2 bg-primary/10 rounded-lg w-fit mb-2">
                                        <Shield className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle>Crisis Communication</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            One-click emergency landing page
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Official statement section
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Verified facts repository
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card className="relative overflow-hidden group hover:shadow-lg transition-shadow">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <CardHeader>
                                    <div className="p-2 bg-primary/10 rounded-lg w-fit mb-2">
                                        <Globe className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle>Full Platform Control</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-2 text-sm text-muted-foreground">
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Headless or traditional CMS options
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Custom domain and branding
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                            Complete data ownership
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-primary/10 via-purple-500/10 to-pink-500/10">
                    <div className="container px-4 md:px-6">
                        <div className="flex flex-col items-center justify-center space-y-4 text-center">
                            <div className="space-y-2">
                                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                                    Ready to Own Your Digital Presence?
                                </h2>
                                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                    Join thousands of influencers, celebrities, and public figures who've taken control with StarConnect
                                </p>
                            </div>
                            <div className="flex flex-col gap-2 min-[400px]:flex-row">
                                <Button size="lg" className="gap-2">
                                    Start Free Trial <Zap className="h-4 w-4" />
                                </Button>
                                <Button size="lg" variant="outline">
                                    Schedule Demo
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
