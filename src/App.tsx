import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom';
import { TOURS } from './data/tours';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BookingModal } from './components/BookingModal';
import { HomePage } from './pages/HomePage';
import { ToursOverviewPage } from './pages/ToursOverviewPage';
import { TourDetailPage } from './pages/TourDetailPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ContactPage } from './pages/ContactPage';
import { BlogIndexPage, BlogDetailPage } from './pages/BlogPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="bg-white py-24 px-4 text-center">
      <div className="max-w-lg mx-auto space-y-4">
        <p className="font-mono text-sm font-semibold text-summit-600">404 · Trail Not Found</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-forest-900">
          This Mountain Trail Does Not Exist
        </h1>
        <p className="text-sm text-forest-900/70">
          Head back to our main basecamp or explore all 18 Himalayan tour categories.
        </p>
        <div className="pt-2 flex items-center justify-center gap-3">
          <Link
            to="/"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-forest-900 hover:bg-forest-800 rounded-lg"
          >
            Back to Home
          </Link>
          <Link
            to="/tours"
            className="px-5 py-2.5 text-sm font-semibold text-forest-900 border border-forest-900/20 rounded-lg"
          >
            View All Tours
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingDefaultTour, setBookingDefaultTour] = useState<string | undefined>(undefined);

  function handleOpenBooking(defaultTour?: string) {
    setBookingDefaultTour(defaultTour);
    setBookingModalOpen(true);
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#11241B]">
        <Navbar onOpenBooking={handleOpenBooking} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={handleOpenBooking} />} />
            <Route path="/tours" element={<ToursOverviewPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/about" element={<AboutPage onOpenBooking={handleOpenBooking} />} />
            <Route path="/gallery" element={<GalleryPage onOpenBooking={handleOpenBooking} />} />
            <Route
              path="/testimonials"
              element={<TestimonialsPage onOpenBooking={handleOpenBooking} />}
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/blog" element={<BlogIndexPage />} />
            <Route
              path="/blog/:slug"
              element={<BlogDetailPage onOpenBooking={handleOpenBooking} />}
            />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />

            {/* Clean URLs for all 18 dedicated tour category landing pages */}
            {TOURS.map((tour) => (
              <Route
                key={tour.slug}
                path={`/${tour.slug}`}
                element={<TourDetailPage tour={tour} onOpenBooking={handleOpenBooking} />}
              />
            ))}

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
        <FloatingWhatsApp />
        <BookingModal
          isOpen={bookingModalOpen}
          defaultTour={bookingDefaultTour}
          onClose={() => setBookingModalOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}
