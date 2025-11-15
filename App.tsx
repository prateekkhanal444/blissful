
import React, { useState, useCallback, useMemo } from 'react';
import type { Photo, Award, View, ContactSubmission } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import Header from './components/Header';
import AdminPanel from './components/AdminPanel';
import { CloseIcon, TrashIcon, MailIcon, PhoneIcon, LocationMarkerIcon } from './components/Icons';

// --- Data Initialization ---
const generateInitialPhotos = (): Photo[] => {
  return Array.from({ length: 100 }, (_, i) => ({
    id: 200 + i, // Changed starting ID to 200 to fix broken images
    url: `https://picsum.photos/id/${200 + i}/800/600`,
    title: `Serene Capture ${i + 1}`,
    category: ['Portraits', 'Weddings', 'Landscapes', 'Events', 'Nature'][i % 5],
  }));
};

const initialAwards: Award[] = [
  { id: 1, year: 2023, title: "Photographer of the Year", description: "Awarded by the National Photography Association for outstanding portfolio work." },
  { id: 2, year: 2022, title: "Golden Lens Award", description: "First place in the International Wedding Photography category." },
  { id: 3, year: 2021, title: "Nature's Best", description: "Honorable mention for the 'Silent Forest' collection." },
];


// --- Helper Components (defined inside App to reduce file count) ---

const Footer: React.FC = () => (
  <footer className="bg-slate-900/50 mt-12 py-6">
    <div className="container mx-auto px-4 text-center text-gray-400">
      <p>&copy; {new Date().getFullYear()} Blissful Memory Photography. All Rights Reserved.</p>
    </div>
  </footer>
);

interface PhotoModalProps {
  photo: Photo | null;
  onClose: () => void;
}
const PhotoModal: React.FC<PhotoModalProps> = ({ photo, onClose }) => {
  if (!photo) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative animate-fadeIn" onClick={(e) => e.stopPropagation()}>
        <img src={photo.url} alt={photo.title} className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl" />
        <button onClick={onClose} className="absolute -top-4 -right-4 bg-white text-black rounded-full p-2 hover:scale-110 transition-transform">
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};


interface GalleryGridProps {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
  isLoggedIn: boolean;
  onDelete: (id: number) => void;
}
const GalleryGrid: React.FC<GalleryGridProps> = ({ photos, onPhotoClick, isLoggedIn, onDelete }) => {
    const [filter, setFilter] = useState('All');
    const categories = useMemo(() => ['All', ...new Set(photos.map(p => p.category))], [photos]);
    const filteredPhotos = useMemo(() => filter === 'All' ? photos : photos.filter(p => p.category === filter), [photos, filter]);

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-fadeIn">
            <div className="mb-8 text-center">
                <h2 className="text-4xl font-bold mb-2">Our Portfolio</h2>
                <p className="text-lg text-gray-400">Capturing moments that last a lifetime.</p>
            </div>
            <div className="flex justify-center flex-wrap gap-2 mb-8">
                {categories.map(cat => (
                    <button 
                        key={cat} 
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-2 text-sm rounded-full transition-colors duration-300 ${filter === cat ? 'bg-brand-cyan text-brand-dark font-semibold' : 'bg-slate-700 text-gray-300 hover:bg-slate-600'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
                {filteredPhotos.map((photo) => (
                    <div key={photo.id} className="relative mb-4 break-inside-avoid group cursor-pointer" onClick={() => onPhotoClick(photo)}>
                        <img src={photo.url} alt={photo.title} className="w-full rounded-lg shadow-lg hover:shadow-cyan-500/20 transition-all duration-300" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                           <p className="text-white font-bold">{photo.title}</p>
                        </div>
                        {isLoggedIn && (
                            <button onClick={(e) => { e.stopPropagation(); onDelete(photo.id); }} className="absolute top-2 right-2 p-1.5 bg-red-600/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all z-10 hover:bg-red-500">
                                <TrashIcon className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};


// --- Page Components ---

interface HomePageProps {
    photos: Photo[];
    onPhotoClick: (photo: Photo) => void;
    onNavigate: (view: View) => void;
}
const HomePage: React.FC<HomePageProps> = ({ photos, onPhotoClick, onNavigate }) => {
    const featuredPhotos = photos.slice(0, 8);

    return (
        <div className="animate-fadeIn">
            {/* Hero Section */}
            <div 
                className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white bg-cover bg-center"
                style={{ backgroundImage: "url('https://picsum.photos/id/10/1920/1080')" }}
            >
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 p-4">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                        Blissful Memory Photography
                    </h1>
                    <p className="text-lg md:text-2xl mb-8 text-gray-300 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
                        Capturing Life's Precious Moments
                    </p>
                    <button 
                        onClick={() => onNavigate('gallery')}
                        className="bg-brand-cyan text-brand-dark font-bold py-3 px-8 rounded-lg text-lg hover:bg-cyan-500 transition-transform hover:scale-105 duration-300 animate-fadeIn"
                        style={{ animationDelay: '0.6s' }}
                    >
                        View Our Work
                    </button>
                </div>
            </div>

            {/* Featured Works */}
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-2">Featured Works</h2>
                    <p className="text-lg text-gray-400">A glimpse into our portfolio.</p>
                </div>
                <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
                    {featuredPhotos.map((photo) => (
                        <div key={photo.id} className="relative mb-4 break-inside-avoid group cursor-pointer" onClick={() => onPhotoClick(photo)}>
                            <img src={photo.url} alt={photo.title} className="w-full rounded-lg shadow-lg hover:shadow-cyan-500/20 transition-all duration-300" />
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                               <p className="text-white font-bold">{photo.title}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-8">
                    <button onClick={() => onNavigate('gallery')} className="text-brand-cyan hover:underline font-semibold">
                        Explore Full Gallery &rarr;
                    </button>
                </div>
            </div>
            
            {/* About Snippet */}
            <div className="bg-slate-900/50 py-16">
                 <div className="container mx-auto px-8 text-center">
                    <h2 className="text-3xl font-bold mb-4">Passionate Storytellers</h2>
                    <p className="text-gray-400 max-w-3xl mx-auto mb-8">We are more than just photographers; we are visual storytellers dedicated to preserving your most cherished memories with creativity and passion. Our style blends artistry with authenticity.</p>
                    <button onClick={() => onNavigate('about')} className="border border-brand-cyan text-brand-cyan font-bold py-2 px-6 rounded-lg hover:bg-brand-cyan hover:text-brand-dark transition-colors duration-300">
                        Learn More About Us
                    </button>
                 </div>
            </div>
        </div>
    );
};

interface ContactPageProps {
    onFormSubmit: (data: Omit<ContactSubmission, 'id' | 'timestamp'>) => void;
}
const ContactPage: React.FC<ContactPageProps> = ({ onFormSubmit }) => {
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries()) as { name: string; email: string; subject: string; message: string; };
        
        onFormSubmit(data);

        alert("Thank you for your message! We will get back to you shortly.");
        form.reset();
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-fadeIn">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-2">Get In Touch</h2>
                <p className="text-lg text-gray-400">We'd love to hear from you! Let's create something beautiful together.</p>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-slate-800/50 p-8 rounded-xl shadow-lg">
                <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-brand-cyan">Contact Information</h3>
                    <div className="flex items-start gap-4">
                        <LocationMarkerIcon className="w-6 h-6 text-brand-cyan mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold">Our Studio</h4>
                            <p className="text-gray-400">123 Memory Lane, Suite 100<br/>Dreamville, DV 54321</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <MailIcon className="w-6 h-6 text-brand-cyan mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold">Email Us</h4>
                            <p className="text-gray-400 hover:text-brand-cyan transition-colors"><a href="mailto:contact@blissfulmemory.com">contact@blissfulmemory.com</a></p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <PhoneIcon className="w-6 h-6 text-brand-cyan mt-1 flex-shrink-0" />
                        <div>
                            <h4 className="font-bold">Call Us</h4>
                            <p className="text-gray-400 hover:text-brand-cyan transition-colors"><a href="tel:+1234567890">(123) 456-7890</a></p>
                        </div>
                    </div>
                </div>

                <div>
                     <h3 className="text-2xl font-semibold text-brand-cyan mb-6">Send Us a Message</h3>
                     <form onSubmit={handleFormSubmit} className="space-y-4">
                         <div>
                            <label htmlFor="name" className="sr-only">Name</label>
                            <input type="text" id="name" name="name" placeholder="Your Name" required className="w-full bg-slate-700 text-white p-3 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none transition-shadow" />
                         </div>
                         <div>
                            <label htmlFor="email" className="sr-only">Email</label>
                            <input type="email" id="email" name="email" placeholder="Your Email" required className="w-full bg-slate-700 text-white p-3 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none transition-shadow" />
                         </div>
                         <div>
                            <label htmlFor="subject" className="sr-only">Subject</label>
                            <input type="text" id="subject" name="subject" placeholder="Subject" required className="w-full bg-slate-700 text-white p-3 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none transition-shadow" />
                         </div>
                         <div>
                            <label htmlFor="message" className="sr-only">Message</label>
                            <textarea id="message" name="message" rows={5} placeholder="Your Message" required className="w-full bg-slate-700 text-white p-3 rounded-md focus:ring-2 focus:ring-brand-cyan outline-none transition-shadow"></textarea>
                         </div>
                         <button type="submit" className="w-full bg-brand-cyan text-brand-dark font-bold py-3 px-6 rounded-lg hover:bg-cyan-500 transition-colors duration-300">
                            Send Message
                         </button>
                     </form>
                </div>
            </div>
        </div>
    );
};


// --- Main App Component ---
const App: React.FC = () => {
  const [photos, setPhotos] = useLocalStorage<Photo[]>('photos', generateInitialPhotos());
  const [awards, setAwards] = useLocalStorage<Award[]>('awards', initialAwards);
  const [contactSubmissions, setContactSubmissions] = useLocalStorage<ContactSubmission[]>('contactSubmissions', []);
  const [currentView, setCurrentView] = useState<View>('home');
  const [isLoggedIn, setIsLoggedIn] = useLocalStorage<boolean>('isLoggedIn', false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsLoggedIn(true);
    }
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('gallery');
  };

  const deletePhotoFromGallery = (id: number) => {
     if (window.confirm('Are you sure you want to delete this photo?')) {
        setPhotos(photos.filter(p => p.id !== id));
     }
  };

  const handleContactSubmit = (data: Omit<ContactSubmission, 'id' | 'timestamp'>) => {
    const newSubmission: ContactSubmission = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        ...data,
    };
    setContactSubmissions(prev => [newSubmission, ...prev]);
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage photos={photos} onPhotoClick={setSelectedPhoto} onNavigate={setCurrentView} />;
      case 'gallery':
        return <GalleryGrid photos={photos} onPhotoClick={setSelectedPhoto} isLoggedIn={isLoggedIn} onDelete={deletePhotoFromGallery}/>;
      case 'about':
        return (
          <div className="container mx-auto p-4 sm:p-6 lg:p-8 animate-fadeIn">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-2">About Us</h2>
                <p className="text-lg text-gray-400 max-w-3xl mx-auto">We are a passionate team of photographers dedicated to capturing the essence of every moment. Our style is a blend of fine art and photojournalism, creating timeless images you'll cherish forever.</p>
            </div>
            <h3 className="text-3xl font-bold text-center text-brand-cyan mb-8">Achievements & Awards</h3>
            <div className="max-w-4xl mx-auto space-y-6">
                {awards.map(award => (
                    <div key={award.id} className="bg-slate-800/50 p-6 rounded-xl shadow-lg hover:shadow-cyan-500/10 transition-shadow">
                        <p className="text-xl font-semibold">{award.year} - {award.title}</p>
                        <p className="text-gray-400 mt-1">{award.description}</p>
                    </div>
                ))}
            </div>
          </div>
        );
      case 'contact':
        return <ContactPage onFormSubmit={handleContactSubmit} />;
      case 'admin':
        return isLoggedIn 
            ? <AdminPanel 
                photos={photos} setPhotos={setPhotos} 
                awards={awards} setAwards={setAwards} 
                contactSubmissions={contactSubmissions} setContactSubmissions={setContactSubmissions}
                onLogout={handleLogout}
              /> 
            : <AdminLogin onLogin={handleLogin} />;
      default:
        return <div>Page not found</div>;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-grow">
        {renderView()}
      </main>
      <PhotoModal photo={selectedPhoto} onClose={() => setSelectedPhoto(null)} />
      <Footer />
    </div>
  );
};


interface AdminLoginProps {
    onLogin: (success: boolean) => void;
}
const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin') {
            setError('');
            onLogin(true);
        } else {
            setError('Invalid username or password');
            onLogin(false);
        }
    };

    return (
        <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-fadeIn">
            <div className="max-w-md w-full space-y-8 bg-slate-800/50 p-10 rounded-xl shadow-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-brand-light">
                        Admin Sign In
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-600 bg-slate-700 placeholder-gray-400 text-white rounded-t-md focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan focus:z-10 sm:text-sm"
                                placeholder="Username"
                            />
                        </div>
                        <div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-600 bg-slate-700 placeholder-gray-400 text-white rounded-b-md focus:outline-none focus:ring-brand-cyan focus:border-brand-cyan focus:z-10 sm:text-sm"
                                placeholder="Password"
                            />
                        </div>
                    </div>
                    {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-brand-dark bg-brand-cyan hover:bg-cyan-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-dark focus:ring-cyan-500 transition-colors duration-300"
                        >
                            Sign in
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default App;