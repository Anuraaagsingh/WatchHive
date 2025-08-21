import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Collection } from "@shared/schema";

interface CollectionCardProps {
  collection: Collection;
}

export default function CollectionCard({ collection }: CollectionCardProps) {
  return (
    <Card 
      className={`bg-gradient-to-br ${collection.gradient || 'from-blue-600 to-blue-800'} text-white cursor-pointer hover:scale-105 transition-transform border-0`}
      data-testid={`collection-card-${collection.id}`}
    >
      <CardContent className="p-6">
        <div className="text-3xl mb-4">
          {collection.icon?.includes('fas') ? (
            <i className={collection.icon}></i>
          ) : (
            <span>🎬</span>
          )}
        </div>
        <h3 className="text-xl font-semibold mb-2" data-testid={`collection-title-${collection.id}`}>{collection.title}</h3>
        <p className="mb-4 opacity-90">{collection.movieIds?.length || 0} Movies</p>
        <Button 
          className="bg-white/20 hover:bg-white/30 transition-colors border-0"
          data-testid={`browse-collection-${collection.id}`}
        >
          Browse Collection
        </Button>
      </CardContent>
    </Card>
  );
}
