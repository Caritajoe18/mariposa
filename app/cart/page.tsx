'use client';

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import LocalStorageService, { Artwork, CartItem } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { Trash2, Plus, Minus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CartItemWithArtwork extends CartItem {
    artwork: Artwork;
}

const Cart = () => {
    const { toast } = useToast();
    const [cartItems, setCartItems] = useState<CartItemWithArtwork[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        LocalStorageService.initializeData();
        loadCart();
    }, []);

    const loadCart = () => {
        const cart = LocalStorageService.getCart();
        const itemsWithArtwork = cart.map(item => {
            const artwork = LocalStorageService.getArtworkById(item.artwork_id);
            return artwork ? { ...item, artwork } : null;
        }).filter(Boolean) as CartItemWithArtwork[];

        setCartItems(itemsWithArtwork);
        setLoading(false);
    };

    const updateQuantity = (artworkId: string, newQuantity: number) => {
        LocalStorageService.updateCartQuantity(artworkId, newQuantity);
        loadCart();
    };

    const removeItem = (artworkId: string) => {
        LocalStorageService.removeFromCart(artworkId);
        loadCart();
        toast({
            title: "Item removed",
            description: "Item has been removed from your cart.",
        });
    };

    const clearCart = () => {
        LocalStorageService.clearCart();
        loadCart();
        toast({
            title: "Cart cleared",
            description: "All items have been removed from your cart.",
        });
    };

    const total = cartItems.reduce((sum, item) => sum + (item.artwork.price * item.quantity), 0);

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

    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-4xl font-bold text-foreground mariposa-title">Shopping Cart</h1>
                    {cartItems.length > 0 && (
                        <Button variant="outline" onClick={clearCart}>
                            Clear Cart
                        </Button>
                    )}
                </div>

                {cartItems.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg mb-6">Your cart is empty</p>
                        <Link href="/gallery">
                            <Button>Continue Shopping</Button>
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {cartItems.map((item) => (
                                <Card key={item.artwork_id}>
                                    <CardContent className="p-6">
                                        <div className="flex gap-4">
                                            <div className="w-24 h-24 relative overflow-hidden rounded-lg">
                                                <Image
                                                    src={item.artwork.image_url}
                                                    alt={item.artwork.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>

                                            <div className="flex-1">
                                                <h3 className="font-semibold text-lg">{item.artwork.name}</h3>
                                                <p className="text-muted-foreground">by {item.artwork.artist_name}</p>
                                                <p className="text-primary font-bold">${item.artwork.price.toFixed(2)}</p>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    onClick={() => updateQuantity(item.artwork_id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </Button>
                                                <span className="w-8 text-center">{item.quantity}</span>
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    onClick={() => updateQuantity(item.artwork_id, item.quantity + 1)}
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => removeItem(item.artwork_id)}
                                                    className="text-destructive hover:text-destructive"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div>
                            <Card>
                                <CardContent className="p-6">
                                    <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

                                    <div className="space-y-2 mb-4">
                                        {cartItems.map((item) => (
                                            <div key={item.artwork_id} className="flex justify-between text-sm">
                                                <span>{item.artwork.name} × {item.quantity}</span>
                                                <span>${(item.artwork.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t pt-4">
                                        <div className="flex justify-between font-bold text-lg">
                                            <span>Total</span>
                                            <span className="text-primary">${total.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <Button className="w-full mt-6" size="lg">
                                        Proceed to Checkout
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;