import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-brand-gray py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-left">
          <h2 className="text-2xl font-serif text-brand-brown font-bold italic">
            SavorySpace
          </h2>
          <p className="text-sm text-brand-brown-light mt-1">
            Crafted for the discerning palate.<br/>
            Exploring the finest tastes across the subcontinent.
          </p>
        </div>
        <div className="flex gap-6 text-sm text-brand-brown-light">
          <Link href="/" className="hover:text-brand-orange transition-colors">Privacy Policy</Link>
          <Link href="/" className="hover:text-brand-orange transition-colors">Terms of Service</Link>
          <Link href="mailto:contact@savoryspace.com" className="hover:text-brand-orange transition-colors">Contact Us</Link>
          <Link href="/" className="hover:text-brand-orange transition-colors">Locations</Link>
        </div>
        <div className="text-sm text-brand-brown-light">
          &copy; {new Date().getFullYear()} SavorySpace. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
