'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

const Auth = () => {
    const router = useRouter();
    const { toast } = useToast();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simple mock authentication - in a real app, you'd validate credentials
        if (isLogin) {
            if (email && password) {
                localStorage.setItem('mariposa_user', email);
                toast({
                    title: "Welcome back!",
                    description: "You have been logged in successfully.",
                });
                router.push("/dashboard");
            } else {
                toast({
                    title: "Error",
                    description: "Please fill in all fields.",
                    variant: "destructive",
                });
            }
        } else {
            if (email && password && name) {
                localStorage.setItem('mariposa_user', email);
                toast({
                    title: "Account created!",
                    description: "Welcome to Mariposa Art Gallery.",
                });
                router.push("/dashboard");
            } else {
                toast({
                    title: "Error",
                    description: "Please fill in all fields.",
                    variant: "destructive",
                });
            }
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="container mx-auto px-4 py-12 flex justify-center">
                <Card className="w-full max-w-md">
                    <CardHeader>
                        <CardTitle className="text-2xl text-center mariposa-title">
                            {isLogin ? "Welcome Back" : "Join Mariposa"}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {!isLogin && (
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter your full name"
                                        required={!isLogin}
                                    />
                                </div>
                            )}

                            <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    required
                                />
                            </div>

                            <Button type="submit" className="w-full" disabled={loading}>
                                {loading ? "Loading..." : (isLogin ? "Sign In" : "Create Account")}
                            </Button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-muted-foreground">
                                {isLogin ? "Don't have an account?" : "Already have an account?"}
                            </p>
                            <Button
                                variant="link"
                                onClick={() => setIsLogin(!isLogin)}
                                className="p-0 h-auto"
                            >
                                {isLogin ? "Create one here" : "Sign in here"}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Auth;