import React, { useState } from "react";

const servicesData = [
  {
    title: "SEO",
    image: "/seo-img.jpg",
    brief:
      "SEO refers to the practice of optimizing a website to improve its ranking on search engines.",
    fullDescription:
      "SEO refers to the practice of optimizing a website to improve its ranking on search engine result pages (SERPs) for relevant keywords or phrases. It involves technical, creative, and strategic efforts to ensure that search engines like Google, Bing, and Yahoo understand and prioritize your website's content.",
    points: [
      "Keyword Research",
      "On-Page Optimization",
      "Off-Page Optimization",
      "Technical SEO",
      "Content Marketing",
      "Analytics and Tracking",
    ],
  },
  {
    title: "Web Development",
    image: "/web-dev-img.jpg",
    brief:
      "We build websites that are functional, visually appealing and conversion-focused.",
    fullDescription:
      "Web Development Services involve creating a functional, visually appealing, and user-friendly platform that effectively promotes products and services. Websites focus on building a platform that not only showcases your brand but also drives conversions through optimized design, performance, and functionality.",
    points: [
      "Tailored designs aligned with your brand",
      "Responsive layouts for all devices",
      "UI/UX-focused design",
      "Technologies like HTML, CSS, JavaScript, React",
      "Server-side functionality: PHP, Python, Node.js",
      "CMS platforms like WordPress, Drupal, Shopify",
      "Training on CMS tools",
      "Site performance monitoring",
      "Security and feature updates",
    ],
  },
  {
    title: "Graphic Design",
    image: "/Graphic Design1.jpg",
    brief:
      "Exceptional design that tells your brand story with creativity and purpose.",
    fullDescription:
      "At K7 Marketing Group, we believe that exceptional graphic design goes beyond aesthetics—it tells a story, evokes emotions, and creates lasting impressions. Our team of creative professionals combines artistic flair with strategic thinking to design visuals that not only captivate but also drive results.",
    points: [
      "Marketing Collateral Design",
      "Brand Identity Design",
      "Packaging Design",
      "Custom Illustrations and Infographics",
      "Event and Promotional Materials",
      "Typography and Layout Design",
    ],
  },
  {
    title: "Social Media Marketing",
    image: "/social-media-img.jpg",
    brief:
      "Engage, connect, and grow your audience with platform-specific strategies.",
    fullDescription:
      "In today’s digital landscape, social media is the beating heart of any successful marketing strategy. At K7 Marketing Group, we specialize in creating impactful, data-driven social media campaigns that not only capture attention but also deliver measurable results.",
    points: [
      "Social Media Strategy Development",
      "Content Creation and Management",
      "Paid Social Advertising",
      "Community Management",
      "Analytics and Performance Tracking",
      "Influencer Partnerships",
      "Platform-Specific Campaigns",
    ],
  },
  {
    title: "Photography",
    image: "/photography-img.jpg",
    brief:
      "Stunning visuals that tell your story and leave a lasting impression.",
    fullDescription:
      "A picture is worth a thousand words, but the right photograph speaks volumes for your brand. At K7 Marketing Group, we specialize in capturing stunning visuals that not only tell your story but also create a lasting impact.",
    points: [
      "Product Photography",
      "Event Coverage",
      "Lifestyle Shoots",
      "Visual storytelling aligned with your brand",
    ],
  },
];

const ServicesPage = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="bg-[#add8e6] min-h-screen py-20 px-4 sm:px-6 lg:px-8 pt-45">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12">
        Our Services
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {servicesData.map((service, index) => (
          <div
            key={index}
            onClick={() => setSelectedService(service)}
            className="relative cursor-pointer group w-full aspect-[16/9] rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transform group-hover:-translate-y-10 transition-transform duration-500"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-white p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
              <h3 className="text-lg sm:text-xl font-semibold">{service.title}</h3>
              <p className="text-sm text-gray-600 line-clamp-3">{service.brief}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center px-4 pt-30">
          <div className="bg-white rounded-2xl p-6 max-w-xl w-full relative overflow-y-auto max-h-[90vh] shadow-lg">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-3 right-4 text-2xl text-gray-700 hover:text-red-500"
            >
              &times;
            </button>
            <h2 className="text-xl sm:text-2xl font-bold mb-4">{selectedService.title}</h2>
            <p className="mb-4 text-gray-700">{selectedService.fullDescription}</p>
            {selectedService.points?.length > 0 && (
              <>
                <h3 className="font-semibold mb-2">Key Elements:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  {selectedService.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
