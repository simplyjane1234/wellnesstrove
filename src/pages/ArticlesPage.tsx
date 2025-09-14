import React from 'react'
import { ArrowLeft, Clock, Search, Filter } from 'lucide-react'

interface ArticlesPageProps {
  onBack: () => void
  onArticleClick: (articleId: string) => void
}

const ArticlesPage: React.FC<ArticlesPageProps> = ({ onBack, onArticleClick }) => {
  const [selectedCategory, setSelectedCategory] = React.useState('All')
  const [searchTerm, setSearchTerm] = React.useState('')

  const categories = ['All', 'Nutrition', 'Wellness', 'Lifestyle', 'Kids & Family']

  const allArticles = [
    // Nutrition Articles
    {
      id: 'moringa-superfood',
      title: "Moringa: The Everyday Superfood You Should Know About",
      excerpt: "Discover the powerful benefits of moringa, a nutrient-rich superfood packed with vitamins, antioxidants & minerals.",
      image: "https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/morgina-picture-1757827726256-150978534-1757827726256-539453466.png",
      readTime: "7 min read",
      category: "Nutrition",
      date: "September 14, 2025"
    },
    {
      id: 'optimal-hydration',
      title: "Optimal Hydration: How to Stay Energised and Healthy Beyond Just Drinking Water",
      excerpt: "Practical hydration tips with electrolytes and water quality to help you stay energised and focused every day.",
      image: "https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/geminigeneratedimagem9u4o9m9u4o9m9u4-1757860725104-493930953-1757860725103-126333064.png",
      readTime: "6 min read",
      category: "Nutrition",
      date: "September 14, 2025"
    },
    {
      id: 'intermittent-fasting',
      title: "Intermittent Fasting for Beginners: A Gentle Approach to Better Health",
      excerpt: "Learn how to start intermittent fasting safely with practical tips, meal timing strategies, and realistic expectations for sustainable results.",
      image: "https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/intermittent-fasting-hero-1757827726256-150978534-1757827726256-539453466.png",
      readTime: "8 min read",
      category: "Nutrition",
      date: "November 15, 2024"
    },
    {
      id: 'nutrient-dense-foods',
      title: "10 Nutrient-Dense Foods to Transform Your Energy Levels",
      excerpt: "Discover the powerhouse foods that can naturally boost your energy and support optimal health throughout the day.",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=250&fit=crop",
      readTime: "5 min read",
      category: "Nutrition",
      date: "November 10, 2024"
    },

    // Wellness Articles
    {
      id: 'stress-free-meal-planning',
      title: "The Complete Guide to Stress-Free Meal Planning",
      excerpt: "Master the art of meal planning with our proven system that saves time, reduces stress, and improves nutrition.",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop",
      readTime: "8 min read",
      category: "Wellness",
      date: "November 8, 2024"
    },
    {
      id: 'natural-sleep-solutions',
      title: "Natural Sleep Solutions for Better Rest",
      excerpt: "Evidence-based natural approaches to improve sleep quality without relying on medications or supplements.",
      image: "https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/geminigeneratedimage3lhlnq3lhlnq3lhl-1757865271100-51604488-1757865271099-608058601.png",
      readTime: "7 min read",
      category: "Wellness",
      date: "September 15, 2025"
    },
    {
      id: 'mindfulness-practices',
      title: "Simple Mindfulness Practices for Busy Lives",
      excerpt: "Practical mindfulness techniques that fit into your daily routine, from 2-minute breathing exercises to mindful eating.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=250&fit=crop",
      readTime: "6 min read",
      category: "Wellness",
      date: "October 28, 2024"
    },
    {
      id: 'digital-detox',
      title: "Creating Healthy Boundaries with Technology",
      excerpt: "Practical strategies for reducing screen time and creating more meaningful connections with yourself and others.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=250&fit=crop",
      readTime: "5 min read",
      category: "Wellness",
      date: "October 25, 2024"
    },

    // Lifestyle Articles
    {
      id: 'mindful-morning-routines',
      title: "Creating Mindful Morning Routines for Busy Families",
      excerpt: "Simple, science-backed strategies to start your family's day with intention and calm, even with packed schedules.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
      readTime: "7 min read",
      category: "Lifestyle",
      date: "November 12, 2024"
    },
    {
      id: 'sustainable-living',
      title: "Small Changes, Big Impact: Sustainable Living Made Simple",
      excerpt: "Easy, budget-friendly ways to reduce your environmental footprint while improving your family's health and wellbeing.",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&h=250&fit=crop",
      readTime: "6 min read",
      category: "Lifestyle",
      date: "November 1, 2024"
    },
    {
      id: 'home-organization',
      title: "Mindful Home Organization: Creating Calm Spaces",
      excerpt: "Transform your living space into a peaceful sanctuary with intentional organization and mindful design principles.",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=250&fit=crop",
      readTime: "8 min read",
      category: "Lifestyle",
      date: "October 20, 2024"
    },
    {
      id: 'seasonal-wellness',
      title: "Seasonal Wellness: Adapting Your Routine Year-Round",
      excerpt: "Learn how to adjust your wellness practices with the seasons for optimal energy, mood, and health throughout the year.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=250&fit=crop",
      readTime: "7 min read",
      category: "Lifestyle",
      date: "October 15, 2024"
    },

    // Kids & Family Articles
    {
      id: 'mindful-parenting-techniques',
      title: "Mindful Parenting Techniques: Simple Strategies to Stay Calm and Present During Challenging Moments",
      excerpt: "Practical mindful parenting strategies to reduce stress, stay calm during tantrums, and build stronger connections with your child.",
      image: "https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/geminigeneratedimageh0dfwhh0dfwhh0df-1757863997386-264817145-1757863997385-860986742.png",
      readTime: "8 min read",
      category: "Kids & Family",
      date: "December 15, 2024"
    },
    {
      id: 'healthy-habits-kids',
      title: "Building Healthy Habits That Actually Stick",
      excerpt: "Evidence-based approaches to creating lasting lifestyle changes without overwhelming yourself or your family.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop",
      readTime: "6 min read",
      category: "Kids & Family",
      date: "November 6, 2024"
    },
    {
      id: 'family-nutrition',
      title: "Making Nutrition Fun: Healthy Eating for Picky Eaters",
      excerpt: "Creative, stress-free approaches to introducing nutritious foods and building positive relationships with eating.",
      image: "https://images.unsplash.com/photo-1609501676725-7186f734b2b0?w=400&h=250&fit=crop",
      readTime: "7 min read",
      category: "Kids & Family",
      date: "October 18, 2024"
    },
    {
      id: 'screen-time-balance',
      title: "Finding Balance: Screen Time Guidelines for Families",
      excerpt: "Evidence-based recommendations for healthy screen time limits and alternatives that promote development and connection.",
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop",
      readTime: "6 min read",
      category: "Kids & Family",
      date: "October 12, 2024"
    }
  ]

  const filteredArticles = allArticles.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center text-emerald-600 hover:text-emerald-700 transition-colors mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-stone-800 mb-2">Articles</h1>
              <p className="text-stone-600">Evidence-based wellness insights for your journey</p>
            </div>
            
            {/* Search */}
            <div className="mt-4 md:mt-0 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-stone-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 w-full md:w-64"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-1 overflow-x-auto">
            <Filter className="h-4 w-4 text-stone-400 mr-2 flex-shrink-0" />
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'text-stone-600 hover:text-emerald-600 hover:bg-stone-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredArticles.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-stone-500 text-lg">No articles found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onArticleClick(article.id)}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-stone-200 cursor-pointer group"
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
                  <h2 className="font-semibold text-stone-800 mb-2 line-clamp-2 group-hover:text-emerald-700 transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-stone-600 text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-stone-500">{article.date}</span>
                    <span className="text-emerald-600 font-semibold text-sm group-hover:text-emerald-700 transition-colors">
                      Read More →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ArticlesPage
