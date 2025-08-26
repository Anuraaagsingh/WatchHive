import { Play } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-600 mt-16" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="text-xl sm:text-2xl font-bold text-accent-blue mb-4 flex items-center" data-testid="footer-logo">
              <Play className="mr-2 w-5 h-5 sm:w-6 sm:h-6" />
              hexa
            </div>
            <p className="text-dark-300 text-sm">
              Stream your favorite movies and TV shows in high quality. Join millions of users worldwide.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm sm:text-base" data-testid="footer-browse-title">Browse</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-movies">Movies</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-tv">TV Shows</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-collections">Collections</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-new">New Releases</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm sm:text-base" data-testid="footer-community-title">Community</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-discord">Discord Server</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-support">Support</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-faq">FAQ</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-contact">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm sm:text-base" data-testid="footer-legal-title">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-privacy">Privacy Policy</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-terms">Terms of Service</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-dmca">DMCA</a></li>
              <li><a href="#" className="text-dark-300 hover:text-accent-blue transition-colors" data-testid="footer-about">About</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-dark-600 mt-8 pt-8 text-center">
          <p className="text-dark-400 text-xs sm:text-sm" data-testid="footer-copyright">
            © 2024 Hexa.watch. All rights reserved. • Data provided by YTS and community contributors.
          </p>
        </div>
      </div>
    </footer>
  );
}