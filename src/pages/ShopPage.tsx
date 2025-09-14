import React, { useState } from 'react'
import { Star, ExternalLink, Filter, Heart } from 'lucide-react'

const ShopPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'Nutrition Tools', 'Kids & Family', 'Wellness', 'Books & Guides']

  const products = [
    {
      id: 1,
      name: "Premium Glass Meal Prep Container Set",
      description: "BPA-free borosilicate glass containers with leak-proof lids. Perfect for healthy meal planning and food storage.",
      image: "https://images.unsplash.com/photo-1585515656968-29f7ba27497f?w=300&h=200&fit=crop",
      price: "$34.99",
      originalPrice: "$49.99",
      rating: 4.8,
      reviews: 1247,
      category: "Nutrition Tools",
      affiliate: true,
      features: ["Microwave & dishwasher safe", "Leak-proof design", "Set of 10 containers", "Various sizes included"]
    },
    {
      id: 2,
      name: "Family Mindfulness & Gratitude Journal",
      description: "Beautifully designed journal with guided prompts to help families practice gratitude and mindfulness together.",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
      price: "$19.99",
      originalPrice: "$24.99",
      rating: 4.9,
      reviews: 892,
      category: "Kids & Family",
      affiliate: true,
      features: ["90 days of prompts", "Age-appropriate activities", "Hardcover binding", "Beautiful illustrations"]
    },
    {
      id: 3,
      name: "Essential Oil Diffuser with Timer",
      description: "Ultrasonic aromatherapy diffuser with multiple timer settings and LED lighting for creating a calming atmosphere.",
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=200&fit=crop",
      price: "$49.99",
      originalPrice: "$69.99",
      rating: 4.7,
      reviews: 2156,
      category: "Wellness",
      affiliate: true,
      features: ["300ml capacity", "7 LED color options", "Auto shut-off", "Whisper quiet operation"]
    },
    {
      id: 4,
      name: "Stainless Steel Water Bottle with Time Markers",
      description: "Motivational water bottle with hourly time markers to help you stay hydrated throughout the day.",
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=200&fit=crop",
      price: "$24.99",
      originalPrice: "$32.99",
      rating: 4.6,
      reviews: 743,
      category: "Nutrition Tools",
      affiliate: true,
      features: ["32oz capacity", "Double-wall insulation", "BPA-free", "Leak-proof lid"]
    },
    {
      id: 5,
      name: "The Complete Guide to Family Nutrition",
      description: "Comprehensive book covering evidence-based nutrition strategies for families, with meal plans and recipes.",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=200&fit=crop",
      price: "$16.99",
      originalPrice: "$21.99",
      rating: 4.9,
      reviews: 1834,
      category: "Books & Guides",
      affiliate: true,
      features: ["300+ pages", "50 family recipes", "Meal planning guides", "Expert-reviewed content"]
    },
    {
      id: 6,
      name: "Bamboo Cutting Board Set with Juice Groove",
      description: "Eco-friendly bamboo cutting boards in multiple sizes, perfect for healthy meal preparation.",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop",
      price: "$39.99",
      originalPrice: "$54.99",
      rating: 4.8,
      reviews: 967,
      category: "Nutrition Tools",
      affiliate: true,
      features: ["Set of 3 boards", "Antimicrobial bamboo", "Juice groove design", "Easy to clean"]
    }
  ]

  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(product => product.category === selectedCategory)

  return (
    <div className="py-12 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-stone-800 mb-4">Wellness Shop</h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Carefully curated products to support your wellness journey. All recommendations are based on quality, 
            value, and alignment with our evidence-based approach to health.
          </p>
        </div>

        {/* Affiliate Disclosure */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-8">
          <p className="text-amber-800 text-sm">
            <strong>Affiliate Disclosure:</strong> Some links on this page are affiliate links, which means we may earn a small commission 
            if you make a purchase through these links. This doesn't affect the price you pay and helps us continue providing valuable content. 
            We only recommend products we genuinely believe in and use ourselves.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center text-stone-600 mr-4">
            <Filter className="h-5 w-5 mr-2" />
            <span className="font-medium">Filter by:</span>
          </div>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-stone-600 hover:bg-emerald-50 hover:text-emerald-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:bg-stone-50 transition-colors">
                  <Heart className="h-5 w-5 text-stone-400 hover:text-red-500" />
                </button>
                {product.originalPrice && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    SALE
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-stone-600 bg-stone-100 px-2 py-1 rounded">
                    {product.category}
                  </span>
                  <div className="flex items-center">
                    <div className="flex items-center mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-stone-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-stone-500">({product.reviews})</span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-stone-800 mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                  {product.description}
                </p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-stone-800 mb-2">Key Features:</h4>
                  <ul className="text-xs text-stone-600 space-y-1">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <div className="w-1 h-1 bg-emerald-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-xl font-bold text-emerald-600">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-stone-500 line-through">{product.originalPrice}</span>
                    )}
                  </div>
                  {product.affiliate && (
                    <span className="text-xs text-stone-500 bg-stone-100 px-2 py-1 rounded">
                      Affiliate
                    </span>
                  )}
                </div>

                <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center">
                  View Product
                  <ExternalLink className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why We Recommend */}
        <div className="mt-16 bg-white rounded-2xl p-8 lg:p-12">
          <h2 className="text-2xl font-bold text-stone-800 mb-6 text-center">
            Why We Recommend These Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Quality Tested</h3>
              <p className="text-stone-600 text-sm">
                Every product is thoroughly researched and tested by our team or trusted community members.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Family-Friendly</h3>
              <p className="text-stone-600 text-sm">
                All recommendations are safe and suitable for families with children of all ages.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <ExternalLink className="h-8 w-8 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Value-Focused</h3>
              <p className="text-stone-600 text-sm">
                We prioritize products that offer excellent value and align with our wellness philosophy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShopPage
