'use client';

import { useEffect, useState } from "react";
import ArtworkCard from "@/components/ArtworkCard";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import LocalStorageService, { Artwork } from "@/lib/localStorage";
import { Loader2 } from "lucide-react";

const categories = ["all", "painting", "sculpture", "photography", "digital", "mixed_media", "drawing"];

const Gallery = () => {
    const [artwork, setArtwork] = useState<Artwork[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("all");

    useEffect(() => {
        LocalStorageService.initializeData();
        const artworkData = LocalStorageService.getArtworkByCategory(selectedCategory);
        setArtwork(artworkData);
        setLoading(false);
    }, [selectedCategory]);

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <h1 className="text-4xl font-bold mb-8 text-foreground mariposa-title">Art Gallery</h1>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-12">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={selectedCategory === category ? "default" : "outline"}
                            onClick={() => setSelectedCategory(category)}
                            className="capitalize"
                        >
                            {category.replace("_", " ")}
                        </Button>
                    ))}
                </div>

                {/* Artwork Grid */}
                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                ) : artwork.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {artwork.map((art) => (
                            <ArtworkCard
                                key={art.id}
                                id={art.id}
                                name={art.name}
                                imageUrl={art.image_url}
                                price={art.price}
                                category={art.category}
                                artistName={art.artist_name}
                                quantity={art.quantity}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">
                            No artwork found in this category.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Gallery;