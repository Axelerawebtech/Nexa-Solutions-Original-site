import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="py-12 px-4 sm:px-6 md:px-8 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        
        {/* Column 1 - Left */}
        <div className="text-center sm:text-left">
          <Link to='/'>
            <img src='/logo-k7.png' className='w-20 mx-auto sm:mx-0' alt='Logo' />
          </Link>
          <p className='text-gray-400 mt-4'>K7 Marketing Group</p>
          <p className="text-gray-400 mt-2">
            Design is the body language of your<br /> marketing. Don’t slouch.
          </p>
          <div className="mt-8 text-gray-500 text-sm">
            © {new Date().getFullYear()}. All rights reserved.
          </div>
        </div>

        {/* Column 2 - Center */}
        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to='/' className="text-gray-400 hover:text-white transition">Home</Link></li>
            <li><Link to='/about-us' className="text-gray-400 hover:text-white transition">About Us</Link></li>
            <li><Link to='/blogs' className="text-gray-400 hover:text-white transition">Blogs</Link></li>
            <li><Link to='/contact-us' className="text-gray-400 hover:text-white transition">Contact Us</Link></li>
          </ul>
        </div>

        {/* Column 3 - Right */}
        <div className="text-center sm:text-left">
          <h3 className="text-lg font-semibold mb-6">Policies</h3>
          <ul className="space-y-3">
            <li><Link to='/cookie-policy' className="text-gray-400 hover:text-white transition">Cookie Policy</Link></li>
            <li><Link to='/terms-and-conditions' className="text-gray-400 hover:text-white transition">Terms and Conditions</Link></li>
            <li><Link to='/privacy-policy' className="text-gray-400 hover:text-white transition">Privacy Policy</Link></li>
          </ul>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
