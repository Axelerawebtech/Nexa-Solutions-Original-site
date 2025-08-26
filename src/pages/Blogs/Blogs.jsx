import React from 'react';
import { Link } from 'react-router-dom';

const Blogs = () => {
  const blogData = [
    {
      title: 'Why Social Media Marketing is the Backbone of Modern Branding',
      image: '/social-media-img-2.jpg',
      link: '/why-social-media-marketing-is-the-backbone-of-modern-branding?'
    },
    {
      title: 'Beginners Guide to Graphic Design in 2025 – Learn the Basics Easily',
      image: '/Graphic Design2.jpg',
      link: '/beginners-guide-to-graphic-design-in-2025-learn-the-basics-easily'
    },
    {
      title: 'Why Web Development is Important in 2025',
      image: '/web-dev-img-2.jpg',
      link: '/why-web-development-is-important-in-2025'
    }
  ];

  return (
    <div className='bg-[#add8e6] min-h-screen py-20 px-4 sm:px-6 lg:px-8 pt-45'>
      <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12'>Blogs</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-7xl mx-auto'>

        {blogData.map((blog, index) => (
          <Link
            to={blog.link}
            key={index}
            className='block bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden'
          >
            <div className='p-4'>
              <h2 className='text-lg font-semibold mb-4 text-gray-800'>{blog.title}</h2>
              <div className='relative aspect-[16/9] overflow-hidden rounded-xl group'>
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="absolute top-0 left-0 w-full h-[150%] object-cover object-top transition-transform duration-500 group-hover:-translate-y-40"
                />
              </div>
            </div>
          </Link>
        ))}

      </div>
    </div>
  );
};

export default Blogs;
