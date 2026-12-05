import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/components/ui/use-toast";
import ArtworkCard from "./shared/ArtworkCard";
import Pagination from "./shared/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useArtworkImage } from "@/hooks/useArtworkImage";

interface ArtworkGridProps {
  limit?: number;
  artworks?: any[];
  isLoading?: boolean;
  viewMode?: string;
  onLikeToggle?: any;
  isLiked?: any;
}

// Component to handle individual artwork with proper image loading
const ArtworkCardWithImage = ({ artwork }: { artwork: {
  id: string;
  title: string;
  price: number;
  category: string | null;
  description: string | null;
  image_path: string | null;
  slug: string | null;
  status?: "available" | "sold" | "reserved" | "draft" | "hidden";
  artist: {
    full_name: string | null;
  } | null;
} }) => {
  const { imageUrl } = useArtworkImage(artwork.image_path);
  
  return (
    <ArtworkCard 
      key={artwork.id} 
      artwork={{
        id: artwork.id,
        slug: artwork.slug,
        title: artwork.title,
        artist: artwork.artist?.full_name || "Independent Artist",
        price: artwork.price,
        image: imageUrl,
        status: artwork.status,
        category: artwork.category || "Uncategorized"
      }} 
    />
  );
};

export interface ArtworkQueryFilters {
  category?: string;
  sort?: string;
}

export const useArtworks = (limit?: number, filters?: ArtworkQueryFilters) => {
  const {
    page,
    totalPages,
    totalItems,
    setTotalItems,
    isLoading,
    setIsLoading,
    goToPage,
    calculateRange,
    limit: paginationLimit
  } = usePagination({ initialLimit: limit || 8 });

  const category = filters?.category || "All works";
  const sort = filters?.sort || "recent";

  const { data: artworks, isLoading: initialLoading } = useQuery({
    queryKey: ["artworks", page, category, sort],
    queryFn: async () => {
      const { from, to } = calculateRange();
      setIsLoading(true);
      
      try {
        let query = supabase
          .from("artworks")
          .select(`
            id,
            title,
            price,
            category,
            style,
            description,
            image_path,
            slug,
            status,
            artist:profiles!artworks_artist_id_fkey (
              id,
              full_name
            )
          `, { count: "exact" })
          .eq("status", "available")
          .or("category.is.null,category.neq.Uncategorized");

        if (category && category !== "All works") {
          query = query.or(`category.ilike.%${category}%,style.ilike.%${category}%`);
        }

        if (sort === "price_asc") {
          query = query.order("price", { ascending: true });
        } else if (sort === "price_desc") {
          query = query.order("price", { ascending: false });
        } else {
          query = query.order("created_at", { ascending: false });
        }

        const { data, error, count } = await query.range(from, to);
        
        if (error) throw error;
        
        setTotalItems(count ?? 0);
        
        return data || [];
      } finally {
        setIsLoading(false);
      }
    }
  });

  return {
    artworks,
    isLoading: initialLoading,
    isLoadingMore: isLoading,
    page,
    totalPages,
    goToPage
  };
};

const ArtworkGrid = ({ limit, artworks: passedArtworks, isLoading: passedIsLoading }: ArtworkGridProps) => {
  const { artworks: fetchedArtworks, isLoading: fetchedIsLoading, isLoadingMore, page, totalPages, goToPage } = useArtworks(limit);
  const { toast } = useToast();

  const artworks = passedArtworks || fetchedArtworks;
  const isLoading = passedIsLoading !== undefined ? passedIsLoading : fetchedIsLoading;

  useEffect(() => {
    if (passedArtworks) return; // Don't subscribe to changes if using passed artworks
    
    const channel = supabase
      .channel('artwork-changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'artworks' },
        (payload) => {
          toast({
            title: "New Artwork Added",
            description: "A new artwork has been added to the gallery.",
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [toast, passedArtworks]);

  if (isLoading) return <div>Loading artworks...</div>;

  if (!artworks?.length) {
    return <div className="text-center text-gray-500">No artworks available at this time</div>;
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artworks.map((artwork: any) => (
          <ArtworkCardWithImage key={artwork.id} artwork={artwork} />
        ))}
      </div>
      {!limit && !passedArtworks && totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
      )}
    </div>
  );
};

export default ArtworkGrid;

