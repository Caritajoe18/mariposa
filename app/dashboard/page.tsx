'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import LocalStorageService, { Artwork } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import ArtworkCard from "@/components/ArtworkCard";

const Dashboard = () => {
    const router = useRouter();
    const { toast } = useToast();
    const [user, setUser] = useState<string | null>(null);
    const [userArtwork, setUserArtwork] = useState<Artwork[]>([]);
    const [showAddForm, setShowAddForm] = useState(false);

    // Form state
    const [name, setName] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const savedUser = localStorage.getItem('mariposa_user');
        if (!savedUser) {
            router.push('/auth');
            return;
        }
        setUser(savedUser);

        // Load user's artwork (in a real app, you'd filter by user)
        LocalStorageService.initializeData();
        const allArtwork = LocalStorageService.getAllArtwork();
        // For demo purposes, show all artwork as if user created them
        setUserArtwork(allArtwork.slice(0, 3));
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const newArtwork = LocalStorageService.addArtwork({
                name,
                image_url: imageUrl,
                price: parseFloat(price),
                category: category as any,
                quantity: 1,
                artist_name: user || "Unknown Artist",
                description,
            });

            setUserArtwork(prev => [newArtwork, ...prev]);

            // Reset form
            setName("");
            setImageUrl("");
            setPrice("");
            setCategory("");
            setDescription("");
            setShowAddForm(false);

            toast({
                title: "Artwork added!",
                description: "Your artwork has been added to the gallery.",
            });
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to add artwork. Please try again.",
                variant: "destructive",
            });
        }

        setLoading(false);
    };

    if (!user) {
        return null; // Will redirect to auth
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-4xl font-bold text-foreground mariposa-title">Artist Dashboard</h1>
                    <Button onClick={() => setShowAddForm(!showAddForm)}>
                        {showAddForm ? "Cancel" : "Add New Artwork"}
                    </Button>
                </div>

                {showAddForm && (
                    <Card className="mb-8">
                        <CardHeader>
                            <CardTitle>Add New Artwork</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="name">Artwork Name</Label>
                                        <Input
                                            id="name"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter artwork name"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="price">Price ($)</Label>
                                        <Input
                                            id="price"
                                            type="number"
                                            step="0.01"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                            placeholder="0.00"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="category">Category</Label>
                                        <Select value={category} onValueChange={setCategory} required>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select category" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="painting">Painting</SelectItem>
                                                <SelectItem value="sculpture">Sculpture</SelectItem>
                                                <SelectItem value="photography">Photography</SelectItem>
                                                <SelectItem value="digital">Digital</SelectItem>
                                                <SelectItem value="mixed_media">Mixed Media</SelectItem>
                                                <SelectItem value="drawing">Drawing</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="imageUrl">Image URL</Label>
                                        <Input
                                            id="imageUrl"
                                            type="url"
                                            value={imageUrl}
                                            onChange={(e) => setImageUrl(e.target.value)}
                                            placeholder="https://example.com/image.jpg"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Textarea
                                        id="description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        placeholder="Describe your artwork..."
                                        rows={3}
                                    />
                                </div>

                                <Button type="submit" disabled={loading}>
                                    {loading ? "Adding..." : "Add Artwork"}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                )}

                <div>
                    <h2 className="text-2xl font-semibold mb-6">Your Artwork</h2>
                    {userArtwork.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {userArtwork.map((artwork) => (
                                <ArtworkCard
                                    key={artwork.id}
                                    id={artwork.id}
                                    name={artwork.name}
                                    imageUrl={artwork.image_url}
                                    price={artwork.price}
                                    category={artwork.category}
                                    artistName={artwork.artist_name}
                                    quantity={artwork.quantity}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-muted-foreground text-lg mb-4">
                                You haven't added any artwork yet.
                            </p>
                            <Button onClick={() => setShowAddForm(true)}>
                                Add Your First Artwork
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;