'use client';

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import LocalStorageService, { Artwork } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import Link from "next/link";

const ArtworkDetail = () => {
    const params = useParams();
    const { toast } = useToast();
    const [artwork, setArtwork] = useState<Artwork | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            LocalStorageService.initializeData();
            const artworkData = LocalStorageService.getArtworkById(params.id as string);
            setArtwork(artworkData);
            setLoading(false);
        }
    }, [params.id]);

    const handleAddToCart = () => {
        if (artwork) {
            LocalStorageService.addToCart(artwork.id);
            toast({
                title: "Added to cart",
                description: `${artwork.name} has been added to your cart.`,
            });
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar />
                <div className="container mx-auto px-4 py-12">
                    <div className="animate-pulse">Loading...</div>
                </div>
            </div>
        );
    }

    if (!artwork) {
        return (
            <div className="min-h-screen bg-background">
                <Navbar />
                <div className="container mx-auto px-4 py-12">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold mb-4">Artwork not found</h1>
                        <Link href="/gallery">
                            <Button>Back to Gallery</Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <Link href="/gallery">
                    <Button variant="ghost" className="mb-6">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Back to Gallery
                    </Button>
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image */}
                    <div className="aspect-square relative overflow-hidden rounded-lg">
                        <Image
                            src={artwork.image_url}
                            alt={artwork.name}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>

                    {/* Details */}
                    <div className="space-y-6">
                        <div>
                            <h1 className="text-4xl font-bold mb-2 text-foreground mariposa-title">
                                {artwork.name}
                            </h1>
                            <p className="text-xl text-muted-foreground">by {artwork.artist_name}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <Badge variant="secondary" className="text-sm">
                                {artwork.category}
                            </Badge>
                            {artwork.quantity === 0 && (
                                <Badge variant="destructive" className="text-sm">
                                    Sold Out
                                </Badge>
                            )}
                        </div>

                        <Card>
                            <CardContent className="p-6">
                                <div className="text-3xl font-bold text-primary mb-4">
                                    ${artwork.price.toFixed(2)}
                                </div>

                                {artwork.description && (
                                    <div className="mb-6">
                                        <h3 className="font-semibold mb-2">Description</h3>
                                        <p className="text-muted-foreground">{artwork.description}</p>
                                    </div>
                                )}

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span>Availability:</span>
                                        <span className={artwork.quantity > 0 ? "text-green-600" : "text-red-600"}>
                                            {artwork.quantity > 0 ? "In Stock" : "Sold Out"}
                                        </span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full mt-6"
                                    size="lg"
                                    onClick={handleAddToCart}
                                    disabled={artwork.quantity === 0}
                                >
                                    <ShoppingCart className="h-5 w-5 mr-2" />
                                    {artwork.quantity > 0 ? "Add to Cart" : "Sold Out"}
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ArtworkDetail;