import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";

export default function Home() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />

            {/* Hero Section */}
            <section className="relative h-[600px] overflow-hidden">
                <div className="absolute inset-0">
                    <Image
                        src="/hero-gallery.jpg"
                        alt="Art Gallery Hero"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/50" />
                </div>
                <div className="relative container mx-auto px-4 h-full flex flex-col justify-center max-w-2xl">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground mariposa-title">
                        Discover Unique Art at Mariposa
                    </h1>
                    <p className="text-xl mb-8 text-muted-foreground">
                        A curated collection of contemporary artwork from talented artists around the world
                    </p>
                    <div className="flex gap-4">
                        <Link href="/gallery">
                            <Button size="lg" className="text-lg">
                                Browse Gallery
                            </Button>
                        </Link>
                        <Link href="/auth">
                            <Button size="lg" variant="secondary" className="text-lg">
                                Join as Artist
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Featured Artwork */}
            <section className="py-20 container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4 text-foreground mariposa-title">Featured Artwork</h2>
                    <p className="text-lg text-muted-foreground">
                        Handpicked pieces from our talented artist community
                    </p>
                </div>

                <div className="text-center py-20">
                    <p className="text-muted-foreground text-lg mb-6">
                        Welcome to Mariposa Art Gallery! Browse our collection to see beautiful artwork.
                    </p>
                    <Link href="/gallery">
                        <Button variant="outline" size="lg">
                            View All Artwork
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
    );
}