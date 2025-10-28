export interface Artwork {
    id: string;
    name: string;
    image_url: string;
    price: number;
    category: 'painting' | 'sculpture' | 'photography' | 'digital' | 'mixed_media' | 'drawing';
    quantity: number;
    artist_name: string;
    description?: string;
    created_at: string;
}

export interface CartItem {
    artwork_id: string;
    quantity: number;
    added_at: string;
}

// Sample artwork data
const sampleArtwork: Artwork[] = [
    {
        id: '1',
        name: 'Ocean Dreams',
        image_url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500',
        price: 299,
        category: 'painting',
        quantity: 1,
        artist_name: 'Marina Aqua',
        description: 'A serene ocean landscape with aquamarine hues',
        created_at: new Date().toISOString(),
    },
    {
        id: '2',
        name: 'Butterfly Garden',
        image_url: 'https://unsplash.com/photos/black-and-white-butterfly-on-gray-and-white-stone-IC8zpKz6qF0',
        price: 450,
        category: 'photography',
        quantity: 1,
        artist_name: 'Sofia Mariposa',
        description: 'Delicate butterflies in a magical garden setting',
        created_at: new Date().toISOString(),
    },
    {
        id: '3',
        name: 'Aqua Sculpture',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500',
        price: 750,
        category: 'sculpture',
        quantity: 1,
        artist_name: 'Carlos Rivera',
        description: 'Modern sculpture with flowing aquamarine elements',
        created_at: new Date().toISOString(),
    },
    {
        id: '4',
        name: 'Digital Waves',
        image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500',
        price: 199,
        category: 'digital',
        quantity: 1,
        artist_name: 'Alex Digital',
        description: 'Abstract digital art with flowing wave patterns',
        created_at: new Date().toISOString(),
    },
    {
        id: '5',
        name: 'Turquoise Dreams',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500',
        price: 325,
        category: 'mixed_media',
        quantity: 1,
        artist_name: 'Luna Artista',
        description: 'Mixed media piece with turquoise and aqua tones',
        created_at: new Date().toISOString(),
    },
    {
        id: '6',
        name: 'Pencil Serenity',
        image_url: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500',
        price: 150,
        category: 'drawing',
        quantity: 1,
        artist_name: 'Emma Sketch',
        description: 'Detailed pencil drawing with aquamarine accents',
        created_at: new Date().toISOString(),
    },
];

class LocalStorageService {
    private static ARTWORK_KEY = 'mariposa_artwork';
    private static CART_KEY = 'mariposa_cart';

    // Initialize with sample data if empty
    static initializeData() {
        if (typeof window === 'undefined') return;

        const existingArtwork = localStorage.getItem(this.ARTWORK_KEY);
        if (!existingArtwork) {
            localStorage.setItem(this.ARTWORK_KEY, JSON.stringify(sampleArtwork));
        }

        const existingCart = localStorage.getItem(this.CART_KEY);
        if (!existingCart) {
            localStorage.setItem(this.CART_KEY, JSON.stringify([]));
        }
    }

    // Artwork methods
    static getAllArtwork(): Artwork[] {
        if (typeof window === 'undefined') return sampleArtwork;

        const artwork = localStorage.getItem(this.ARTWORK_KEY);
        return artwork ? JSON.parse(artwork) : sampleArtwork;
    }

    static getArtworkByCategory(category: string): Artwork[] {
        const allArtwork = this.getAllArtwork();
        if (category === 'all') return allArtwork;
        return allArtwork.filter(art => art.category === category);
    }

    static getArtworkById(id: string): Artwork | null {
        const allArtwork = this.getAllArtwork();
        return allArtwork.find(art => art.id === id) || null;
    }

    static addArtwork(artwork: Omit<Artwork, 'id' | 'created_at'>): Artwork {
        if (typeof window === 'undefined') throw new Error('Cannot add artwork on server');

        const newArtwork: Artwork = {
            ...artwork,
            id: Date.now().toString(),
            created_at: new Date().toISOString(),
        };

        const allArtwork = this.getAllArtwork();
        allArtwork.unshift(newArtwork);
        localStorage.setItem(this.ARTWORK_KEY, JSON.stringify(allArtwork));

        return newArtwork;
    }

    // Cart methods
    static getCart(): CartItem[] {
        if (typeof window === 'undefined') return [];

        const cart = localStorage.getItem(this.CART_KEY);
        return cart ? JSON.parse(cart) : [];
    }

    static addToCart(artworkId: string, quantity: number = 1): void {
        if (typeof window === 'undefined') return;

        const cart = this.getCart();
        const existingItem = cart.find(item => item.artwork_id === artworkId);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                artwork_id: artworkId,
                quantity,
                added_at: new Date().toISOString(),
            });
        }

        localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
    }

    static removeFromCart(artworkId: string): void {
        if (typeof window === 'undefined') return;

        const cart = this.getCart();
        const updatedCart = cart.filter(item => item.artwork_id !== artworkId);
        localStorage.setItem(this.CART_KEY, JSON.stringify(updatedCart));
    }

    static updateCartQuantity(artworkId: string, quantity: number): void {
        if (typeof window === 'undefined') return;

        const cart = this.getCart();
        const item = cart.find(item => item.artwork_id === artworkId);

        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(artworkId);
            } else {
                item.quantity = quantity;
                localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
            }
        }
    }

    static clearCart(): void {
        if (typeof window === 'undefined') return;
        localStorage.setItem(this.CART_KEY, JSON.stringify([]));
    }
}

export default LocalStorageService;