import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ArtworkCardProps {
    id: string;
    name: string;
    imageUrl: string;
    price: number;
    category: string;
    artistName: string;
    quantity: number;
}

const ArtworkCard = ({ id, name, imageUrl, price, category, artistName, quantity }: ArtworkCardProps) => {
    return (
        <Link href={`/artwork/${id}`}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
                <div className="aspect-square overflow-hidden relative">
                    <Image
                        src={imageUrl}
                        alt={name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                </div>
                <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-1 text-foreground">{name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">by {artistName}</p>
                    <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                            {category}
                        </Badge>
                        {quantity === 0 && (
                            <Badge variant="destructive" className="text-xs">
                                Sold Out
                            </Badge>
                        )}
                    </div>
                </CardContent>
                <CardFooter className="px-4 pb-4 pt-0">
                    <p className="text-xl font-bold text-primary">${price.toFixed(2)}</p>
                </CardFooter>
            </Card>
        </Link>
    );
};

export default ArtworkCard;