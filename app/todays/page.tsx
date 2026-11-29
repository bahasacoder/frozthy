'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from '@/context/ThemeContext';
interface GalleryItem {
  id: number;
  title: string;
  category: 'Chicken' | 'Farm' | 'Poultry';
  photographer: string;
  imageUrl: string;
  pexelsUrl: string;
  // Bento span classes for desktop layout
  bentoSpan: string;
}

const INITIAL_PHOTOS: GalleryItem[] = [
  {
    id: 1,
    title: 'Free-Range Rooster & Hens',
    category: 'Chicken',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/37030732/pexels-photo-37030732.jpeg',
    pexelsUrl: 'https://www.pexels.com/id-id/foto/ayam-kampung-menjelajahi-hutan-37030732/',
    bentoSpan: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 2,
    title: 'Rural Barn at Sunset',
    category: 'Farm',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/15263049/pexels-photo-15263049.jpeg',
    pexelsUrl: 'https://www.pexels.com/id-id/foto/paruh-ayam-jantan-bulu-ayam-15263049/',
    bentoSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 3,
    title: 'Chickens Grazing at Sunset',
    category: 'Poultry',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/5557747/pexels-photo-5557747.jpeg',
    pexelsUrl: 'https://www.pexels.com/id-id/foto/bidang-lahan-padang-lapangan-5557747/',
    bentoSpan: 'md:col-span-1 md:row-span-2',
  },
  {
    id: 4,
    title: 'Rooster Spreading Wings',
    category: 'Chicken',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/34755967/pexels-photo-34755967.jpeg',
    pexelsUrl: 'https://www.pexels.com/id-id/foto/kamera-dekat-ayam-di-esmeraldas-brasil-34755967/',
    bentoSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 5,
    title: 'Red Farmhouse in Green Field',
    category: 'Farm',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/33091575/pexels-photo-33091575.jpeg',
    pexelsUrl:
      'https://www.pexels.com/id-id/foto/ayam-pelangi-dan-induk-dalam-habitat-alami-33091575/',
    bentoSpan: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 6,
    title: 'Flock Resting Under Wooden Coop',
    category: 'Poultry',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/31127089/pexels-photo-31127089.jpeg',
    pexelsUrl: 'https://images.pexels.com/photos/31127089/pexels-photo-31127089.jpeg',
    bentoSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 7,
    title: 'Wooden Barn in Open Meadow',
    category: 'Farm',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/30468903/pexels-photo-30468903.jpeg',
    pexelsUrl: 'https://www.pexels.com/id-id/foto/ayam-jantan-yang-bersemangat-berjalan-di-luar-ruangan-di-taman-30468903/',
    bentoSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 8,
    title: 'Free-Range Chickens Foraging',
    category: 'Chicken',
    photographer: 'Pexels Contributor',
    imageUrl:
      'https://images.pexels.com/photos/35715911/pexels-photo-35715911.jpeg',
    pexelsUrl:
      'https://www.pexels.com/id-id/foto/tampilan-jarak-dekat-seekor-ayam-betina-berbintik-di-lingkungan-lumbung-35715911/',
    bentoSpan: 'md:col-span-2 md:row-span-1',
  },
];

// Bento grid slot patterns so shuffled images always keep a clean Bento layout
const BENTO_SLOTS = [
  'md:col-span-2 md:row-span-2',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-2',
  'md:col-span-1 md:row-span-1',
  'md:col-span-2 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-1 md:row-span-1',
  'md:col-span-2 md:row-span-1',
];

export default function FarmBentoGalleryPage() {
  const { isDarkMode } = useTheme();
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
      setMounted(true);
    }, []);
  
   const clientDarkMode = mounted ? isDarkMode : false;

  const [photos, setPhotos] = useState<GalleryItem[]>(INITIAL_PHOTOS);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  // Randomize photos on initial client mount & whenever Shuffle is clicked
  const shufflePhotos = () => {
    setPhotos((prev) => {
      const shuffled = [...prev];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      // Re-assign Bento span sizes to preserve the asymmetric grid structure
      return shuffled.map((item, idx) => ({
        ...item,
        bentoSpan: BENTO_SLOTS[idx % BENTO_SLOTS.length],
      }));
    });
  };

  useEffect(() => {
    shufflePhotos();
  }, []);

  const filteredPhotos =
    selectedCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? 'bg-[#121211] text-[#f2eee9]'
          : 'bg-[#f7f5f0] text-[#262320]'
      }`}
    >
      {/* Top Navbar */}
      <header
        className={`sticky top-0 z-40 border-b px-4 py-4 backdrop-blur-md sm:px-8 ${
          isDarkMode
            ? 'bg-[#1a1917]/90 border-[#2e2c28]'
            : 'bg-white/90 border-[#e5dfd5]'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div>
            <span
              className={`text-xs font-bold tracking-widest uppercase ${
                isDarkMode ? 'text-[#e5984b]' : 'text-[#b86214]'
              }`}
            >
              Pexels Curated Collection
            </span>
            <h1 className="font-serif text-xl font-bold sm:text-2xl">
              Farm &amp; Free-Range Chicken Gallery
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Randomize / Shuffle Button */}
            <button
              onClick={shufflePhotos}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all active:scale-95 sm:text-sm ${
                isDarkMode
                  ? 'bg-[#e5984b] text-[#141414] hover:bg-[#f0a860]'
                  : 'bg-[#b86214] text-white hover:bg-[#9c510e]'
              }`}
            >
              <span>🔀</span>
              <span>Shuffle Bento</span>
            </button>

           
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        {/* Category Filter Pills */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {['All', 'Chicken', 'Farm', 'Poultry'].map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? isDarkMode
                        ? 'bg-[#f2eee9] text-[#141414]'
                        : 'bg-[#262320] text-white'
                      : isDarkMode
                      ? 'bg-[#22201d] text-[#a8a196] hover:text-white'
                      : 'bg-white text-[#69625a] hover:text-black border border-[#e5dfd5]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
          <p
            className={`text-xs sm:text-sm ${
              isDarkMode ? 'text-[#9e978d]' : 'text-[#6e675f]'
            }`}
          >
            Showing {filteredPhotos.length} photos &bull; Click any card to
            expand
          </p>
        </div>

        {/* Responsive Bento Grid */}
        <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[240px] md:grid-cols-4">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setActivePhoto(photo)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                selectedCategory === 'All' ? photo.bentoSpan : 'col-span-1 row-span-1'
              } ${
                isDarkMode ? 'border-[#2e2c28] bg-[#1c1b19]' : 'border-[#e5dfd5] bg-white'
              }`}
            >
              {/* Image */}
              <img
                src={photo.imageUrl}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
            

            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
