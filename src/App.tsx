import { useEffect, useMemo, useState } from 'react';
import { AboutHeritage } from './components/AboutHeritage';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { FinancingSimulator } from './components/FinancingSimulator';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSearch } from './components/HeroSearch';
import { MobileBottomBar } from './components/MobileBottomBar';
import { NeighborhoodsSection } from './components/NeighborhoodsSection';
import { OwnerLeadSection } from './components/OwnerLeadSection';
import { PropertyCatalog, SortOption } from './components/PropertyCatalog';
import { PropertyModal } from './components/PropertyModal';
import { PROPERTIES } from './data/properties';
import { Property, SearchFilters } from './types/property';

const INITIAL_FILTERS: SearchFilters = {
  transaction: 'todos',
  category: 'todos',
  neighborhood: 'todos',
  minBedrooms: 0,
  maxPrice: 0,
  codeQuery: '',
};

const FAVORITES_KEY = 'imoveis-mancini-favorites-v1';

export function App() {
  const [filters, setFilters] = useState<SearchFilters>(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('destaques');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [simulatorPrice, setSimulatorPrice] = useState<number | undefined>(undefined);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const allNeighborhoods = useMemo(
    () => Array.from(new Set(PROPERTIES.map((p) => p.neighborhood))).sort(),
    []
  );

  const allCategories = useMemo(
    () => Array.from(new Set(PROPERTIES.map((p) => p.category))).sort(),
    []
  );

  const filteredProperties = useMemo(() => {
    const query = filters.codeQuery.trim().toLowerCase();

    const list = PROPERTIES.filter((p) => {
      if (query) {
        const matchCode = p.code.toLowerCase().includes(query);
        const matchTitle = p.title.toLowerCase().includes(query);
        const matchBairro = p.neighborhood.toLowerCase().includes(query);
        if (!matchCode && !matchTitle && !matchBairro) return false;
      }
      if (filters.transaction !== 'todos' && p.transaction !== filters.transaction) {
        return false;
      }
      if (filters.category !== 'todos' && p.category !== filters.category) {
        return false;
      }
      if (filters.neighborhood !== 'todos' && p.neighborhood !== filters.neighborhood) {
        return false;
      }
      if (filters.minBedrooms > 0 && p.bedrooms < filters.minBedrooms) {
        return false;
      }
      if (filters.maxPrice > 0 && p.price > filters.maxPrice) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'menor-preco') return a.price - b.price;
      if (sortBy === 'maior-preco') return b.price - a.price;
      if (sortBy === 'maior-area') return b.area - a.area;
      // destaques: opportunity first, then featured
      const scoreA = (a.opportunity ? 2 : 0) + (a.featured ? 1 : 0);
      const scoreB = (b.opportunity ? 2 : 0) + (b.featured ? 1 : 0);
      return scoreB - scoreA;
    });
  }, [filters, sortBy]);

  const opportunityProperty = useMemo(
    () => PROPERTIES.find((p) => p.opportunity),
    []
  );

  const favoriteProperties = useMemo(
    () => PROPERTIES.filter((p) => favorites.includes(p.id)),
    [favorites]
  );

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToCatalog = () => {
    const el = document.getElementById('imoveis');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectNeighborhood = (neighborhood: string) => {
    setFilters({ ...INITIAL_FILTERS, neighborhood });
    scrollToCatalog();
  };

  const handleSimulateProperty = (price: number) => {
    setSimulatorPrice(price);
    const el = document.getElementById('financiamento');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#14171F]">
      <Header
        favoriteCount={favorites.length}
        onOpenFavorites={() => setFavoritesOpen(true)}
        onQuickFilterTransaction={(transaction) =>
          setFilters({ ...INITIAL_FILTERS, transaction })
        }
      />

      <main>
        <HeroSearch
          filters={filters}
          onChangeFilters={setFilters}
          totalMatches={filteredProperties.length}
          neighborhoods={allNeighborhoods}
          categories={allCategories}
          onExecuteSearch={scrollToCatalog}
        />

        <PropertyCatalog
          properties={filteredProperties}
          allPropertiesCount={PROPERTIES.length}
          opportunityProperty={opportunityProperty}
          filters={filters}
          sortBy={sortBy}
          favorites={favorites}
          onChangeSort={setSortBy}
          onChangeFilters={setFilters}
          onResetFilters={() => setFilters(INITIAL_FILTERS)}
          onToggleFavorite={toggleFavorite}
          onSelectProperty={setSelectedProperty}
        />

        <NeighborhoodsSection onSelectNeighborhood={handleSelectNeighborhood} />

        <FinancingSimulator initialPropertyValue={simulatorPrice} />

        <OwnerLeadSection />

        <AboutHeritage />
      </main>

      <Footer onSelectNeighborhood={handleSelectNeighborhood} />

      <MobileBottomBar
        favoriteCount={favorites.length}
        onOpenFavorites={() => setFavoritesOpen(true)}
      />

      <PropertyModal
        property={selectedProperty}
        isFavorite={selectedProperty ? favorites.includes(selectedProperty.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setSelectedProperty(null)}
        onSimulateProperty={handleSimulateProperty}
      />

      <FavoritesDrawer
        open={favoritesOpen}
        properties={favoriteProperties}
        onClose={() => setFavoritesOpen(false)}
        onRemove={toggleFavorite}
        onSelectProperty={setSelectedProperty}
      />
    </div>
  );
}

export default App;
