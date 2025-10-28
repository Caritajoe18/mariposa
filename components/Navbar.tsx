import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShoppingCart, User } from "lucide-react";

const Navbar = () => {
    return (
        <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold text-primary hover:text-accent transition-colors mariposa-title">
                    Mariposa
                </Link>

                <div className="flex items-center gap-6">
                    <Link href="/" className="text-foreground hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/gallery" className="text-foreground hover:text-primary transition-colors">
                        Gallery
                    </Link>
                    <Link href="/dashboard" className="text-foreground hover:text-primary transition-colors">
                        Dashboard
                    </Link>
                    <Link href="/cart">
                        <Button variant="ghost" size="icon">
                            <ShoppingCart className="h-5 w-5" />
                        </Button>
                    </Link>
                    <Link href="/auth">
                        <Button variant="default" size="sm">
                            <User className="h-4 w-4 mr-2" />
                            Sign In
                        </Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;