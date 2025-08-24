import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className='px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500'>
      
      {/* Top Section */}
      <section className='flex flex-wrap justify-between items-start gap-8 pb-6 border-b border-borderColor'>
        
        {/* Logo and Description */}
        <div>
          <img src={assets.logo} alt='logo' className='h-8 md:h-9' />
          <p className='max-w-80 mt-3'>
            Premium car rental service with a wide selection of luxury and everyday vehicles for all your driving needs.
          </p>
          <div className='flex items-center gap-3 mt-4'>
            <a href='#' target='_blank' rel='noopener noreferrer'>
              <img src={assets.facebook_logo} className='w-5 h-5' alt='Facebook' />
            </a>
            <a href='#' target='_blank' rel='noopener noreferrer'>
              <img src={assets.instagram_logo} className='w-5 h-5' alt='Instagram' />
            </a>
            <a href='#' target='_blank' rel='noopener noreferrer'>
              <img src={assets.twitter_logo} className='w-5 h-5' alt='Twitter' />
            </a>
            <a href='#' target='_blank' rel='noopener noreferrer'>
              <img src={assets.gmail_logo} className='w-5 h-5' alt='Gmail' />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <nav>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Quick Links</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li><a href='#'>Home</a></li>
            <li><a href='#'>Browse Cars</a></li>
            <li><a href='#'>List Your Car</a></li>
            <li><a href='#'>About Us</a></li>
            <li><a href='#'>Blog</a></li>
            <li><a href='#'>Partners</a></li>
          </ul>
        </nav>

        {/* Resources */}
        <nav>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Resources</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li><a href='#'>Help Center</a></li>
            <li><a href='#'>Terms of Service</a></li>
            <li><a href='#'>Privacy Policy</a></li>
            <li><a href='#'>Insurance</a></li>
          </ul>
        </nav>
        
        {/* Contact Info */}
        <div>
          <h2 className='text-base font-medium text-gray-800 uppercase'>Contact</h2>
          <ul className='mt-3 flex flex-col gap-1.5'>
            <li>1234 Luxury Drive</li>
            <li>San Francisco, CA 94107</li>
            <li>+91 9676861887</li>
            <li>sheikfaridhasheik@gmail.com</li>
          </ul>
        </div>
      </section>

      {/* Bottom Section */}
      <section className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
        <p>&copy; {new Date().getFullYear()} Brand. All rights reserved.</p>
        <ul className='flex items-center gap-4'>
          <li><a href='#'>Privacy</a></li>
          <li>|</li>
          <li><a href='#'>Terms</a></li>
          <li>|</li>
          <li><a href='#'>Sitemap</a></li>
        </ul>
      </section>
    </footer>
  );
};

export default Footer;
