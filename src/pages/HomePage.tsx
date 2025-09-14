import React from 'react'
import { ArrowRight, Clock, Star, Heart, Users, Zap, Download, CheckCircle, Utensils, FileText } from 'lucide-react'

interface HomePageProps {
  onArticleClick: (articleId: string) => void
  onNavigateToArticles: () => void
}

const HomePage: React.FC<HomePageProps> = ({ onArticleClick, onNavigateToArticles }) => {
  const featuredArticles = [
    {
      id: 'moringa-superfood',
      title: "Moringa: The Everyday Superfood You Should Know About",
      excerpt: "Discover the powerful benefits of moringa, a nutrient-rich superfood packed with vitamins, antioxidants & minerals.",
      image: "https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/morgina-picture-1757827726256-150978534-1757827726256-539453466.png",
      readTime: "7 min read",
      category: "Nutrition"
    },
    {
      id: 2,
      title: "Creating Mindful Morning Routines for Busy Families",
      excerpt: "Simple, science-backed strategies to start your family's day with intention and calm, even with packed schedules.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
      readTime: "7 min read",
      category: "Lifestyle"
    },
    {
      id: 3,
      title: "The Complete Guide to Stress-Free Meal Planning",
      excerpt: "Master the art of meal planning with our proven system that saves time, reduces stress, and improves nutrition.",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop",
      readTime: "8 min read",
      category: "Wellness"
    },
    {
      id: 4,
      title: "Building Healthy Habits That Actually Stick",
      excerpt: "Evidence-based approaches to creating lasting lifestyle changes without overwhelming yourself or your family.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop",
      readTime: "6 min read",
      category: "Kids & Family"
    }
  ]

  const featuredGuides = [
    {
      id: 1,
      title: "Complete Meal Prep Starter Kit",
      description: "Everything you need to master meal prepping: templates, shopping lists, and 20 family-friendly recipes.",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=350&h=200&fit=crop",
      icon: <Utensils className="h-6 w-6" />,
      downloads: "2,847",
      highlights: ["Weekly meal planning templates", "20 prep-friendly recipes", "Food storage guide"]
    },
    {
      id: 2,
      title: "Family Wellness Checklist Bundle",
      description: "Comprehensive checklists to track and improve your family's overall wellness and daily habits.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=350&h=200&fit=crop",
      icon: <Heart className="h-6 w-6" />,
      downloads: "1,923",
      highlights: ["Daily wellness tracking", "Sleep optimization guide", "Screen time management"]
    },
    {
      id: 3,
      title: "Mindful Parenting Toolkit",
      description: "Practical resources to help you parent with intention, including communication scripts and activities.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=350&h=200&fit=crop",
      icon: <Users className="h-6 w-6" />,
      downloads: "3,156",
      highlights: ["Communication guides", "Family bonding activities", "Emotional regulation techniques"]
    }
  ]

  const recommendedProducts = [
    {
      id: 1,
      name: "Glass Meal Prep Containers Set",
      description: "Durable, leak-proof containers perfect for healthy meal planning",
      image: "https://images.unsplash.com/photo-1585515656968-29f7ba27497f?w=300&h=200&fit=crop",
      price: "$34.99",
      category: "Nutrition Tools"
    },
    {
      id: 2,
      name: "Mindfulness Journal for Families",
      description: "Guided prompts to cultivate gratitude and mindfulness together",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=200&fit=crop",
      price: "$19.99",
      category: "Kids & Family"
    },
    {
      id: 3,
      name: "Essential Oil Diffuser",
      description: "Create a calming atmosphere for relaxation and better sleep",
      image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&h=200&fit=crop",
      price: "$49.99",
      category: "Wellness"
    }
  ]

  return (
    <div>
      {/* About Section - White Background */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-stone-800 mb-6">
            Your Trusted Source for Wellness Wisdom
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed mb-8">
            At Wellness Trove, we believe that true wellness isn't about perfection—it's about progress. 
            Our mission is to provide you with evidence-based, practical guidance that fits into real life. 
            Whether you're looking to improve your family's nutrition, create more mindful daily routines, 
            or simply find balance in a busy world, we're here to support your journey with gentle, 
            sustainable approaches to health and happiness.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Evidence-Based</h3>
              <p className="text-stone-600">All our content is backed by scientific research and expert insights.</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Family-Focused</h3>
              <p className="text-stone-600">Practical solutions that work for busy families and real-life situations.</p>
            </div>
            <div className="text-center">
              <div className="bg-emerald-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-stone-800 mb-2">Gentle Approach</h3>
              <p className="text-stone-600">Sustainable wellness practices that honor your unique journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section - Emerald Background */}
      <section className="relative bg-emerald-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6 leading-tight">
                Discover Your Trove of 
                <span className="text-emerald-700"> Wellness Wisdom</span>
              </h1>
              <p className="text-xl text-stone-700 mb-8 leading-relaxed">
                Evidence-based nutrition, gentle wellness practices, and family-focused lifestyle content 
                to support your journey toward optimal health and happiness.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onNavigateToArticles}
                  className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center"
                >
                  Explore Articles
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
                <button className="border-2 border-emerald-700 text-emerald-700 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-200 transition-colors">
                  Free Guides
                </button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop"
                alt="Serene wellness lifestyle"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles - Stone Background */}
      <section className="py-12 bg-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">Featured Articles</h2>
            <p className="text-lg text-stone-700">
              Discover our latest insights on nutrition, wellness, and family life
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredArticles.map((article) => (
              <div 
                key={article.id} 
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-stone-300 cursor-pointer group"
                onClick={() => onArticleClick(article.id)}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                      {article.category}
                    </span>
                    <div className="flex items-center text-stone-500 text-sm">
                      <Clock className="h-4 w-4 mr-1" />
                      {article.readTime}
                    </div>
                  </div>
                  <h3 className="font-semibold text-stone-800 mb-2 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <button className="text-emerald-600 font-semibold text-sm hover:text-emerald-700 transition-colors flex items-center">
                    Read More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Guides - Slate Background */}
      <section className="py-12 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Free Wellness Guides</h2>
            <p className="text-lg text-slate-700">
              Download our most popular resources to jumpstart your wellness journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredGuides.map((guide) => (
              <div key={guide.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-slate-300">
                <img
                  src={guide.image}
                  alt={guide.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-emerald-100 p-2 rounded-lg">
                      {guide.icon}
                    </div>
                    <div className="flex items-center text-slate-500 text-sm">
                      <Download className="h-4 w-4 mr-1" />
                      {guide.downloads}
                    </div>
                  </div>
                  <h3 className="font-semibold text-slate-800 mb-2 text-lg">
                    {guide.title}
                  </h3>
                  <p className="text-slate-600 text-sm mb-4">
                    {guide.description}
                  </p>
                  <div className="mb-6">
                    <ul className="space-y-1">
                      {guide.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-center text-sm text-slate-600">
                          <CheckCircle className="h-4 w-4 text-emerald-600 mr-2 flex-shrink-0" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button className="w-full bg-emerald-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center">
                    <Download className="h-4 w-4 mr-2" />
                    Download Free
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors flex items-center mx-auto">
              View All Guides
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Recommended Products - Warm Gray Background */}
      <section className="py-12 bg-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Recommended Products</h2>
            <p className="text-lg text-gray-700">
              Carefully curated tools and resources to support your wellness journey
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendedProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden hover:shadow-md transition-shadow border border-gray-300">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                      {product.category}
                    </span>
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-emerald-600">{product.price}</span>
                    <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors">
                      View Product
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <button className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-lg font-semibold hover:bg-emerald-50 transition-colors">
              View All Products
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
