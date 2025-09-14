import React from 'react'
import { Download, FileText, CheckCircle, Users, Utensils, Heart } from 'lucide-react'

const GuidesPage: React.FC = () => {
  const guides = [
    {
      id: 1,
      title: "Complete Meal Prep Starter Kit",
      description: "Everything you need to master meal prepping: templates, shopping lists, storage guides, and 20 family-friendly recipes.",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop",
      category: "Nutrition",
      icon: <Utensils className="h-6 w-6" />,
      downloads: "2,847",
      pages: "24 pages",
      includes: [
        "Weekly meal planning templates",
        "Grocery shopping checklists",
        "Food storage guide",
        "20 prep-friendly recipes",
        "Portion control guide"
      ]
    },
    {
      id: 2,
      title: "Family Wellness Checklist Bundle",
      description: "Comprehensive checklists to track and improve your family's overall wellness, from sleep habits to screen time management.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=250&fit=crop",
      category: "Wellness",
      icon: <Heart className="h-6 w-6" />,
      downloads: "1,923",
      pages: "16 pages",
      includes: [
        "Daily wellness tracking sheets",
        "Sleep optimization checklist",
        "Screen time management guide",
        "Physical activity tracker",
        "Mindfulness practice log"
      ]
    },
    {
      id: 3,
      title: "Mindful Parenting Toolkit",
      description: "Practical resources to help you parent with intention, including communication scripts, activity ideas, and reflection prompts.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=400&h=250&fit=crop",
      category: "Kids & Family",
      icon: <Users className="h-6 w-6" />,
      downloads: "3,156",
      pages: "32 pages",
      includes: [
        "Age-appropriate communication guides",
        "Conflict resolution scripts",
        "Family bonding activity ideas",
        "Emotional regulation techniques",
        "Weekly family meeting templates"
      ]
    }
  ]

  return (
    <div className="py-12 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-stone-800 mb-4">Free Wellness Guides</h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Download our comprehensive guides and templates to support your wellness journey. 
            All resources are evidence-based and designed for real-life application.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-stone-800">15+</h3>
            <p className="text-stone-600">Free Resources</p>
          </div>
          <div className="text-center">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Download className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-stone-800">25,000+</h3>
            <p className="text-stone-600">Downloads</p>
          </div>
          <div className="text-center">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-stone-800">100%</h3>
            <p className="text-stone-600">Free Forever</p>
          </div>
        </div>

        {/* Guides */}
        <div className="space-y-12">
          {guides.map((guide, index) => (
            <div key={guide.id} className={`bg-white rounded-2xl shadow-sm overflow-hidden ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={`lg:flex ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                </div>
                <div className="lg:w-1/2 p-8 lg:p-12">
                  <div className="flex items-center mb-4">
                    <div className="bg-emerald-100 p-2 rounded-lg mr-3">
                      {guide.icon}
                    </div>
                    <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                      {guide.category}
                    </span>
                  </div>
                  
                  <h2 className="text-2xl lg:text-3xl font-bold text-stone-800 mb-4">
                    {guide.title}
                  </h2>
                  
                  <p className="text-stone-600 mb-6 text-lg leading-relaxed">
                    {guide.description}
                  </p>

                  <div className="flex items-center space-x-6 mb-6 text-sm text-stone-500">
                    <span>{guide.pages}</span>
                    <span>•</span>
                    <span>{guide.downloads} downloads</span>
                  </div>

                  <div className="mb-8">
                    <h3 className="font-semibold text-stone-800 mb-3">What's included:</h3>
                    <ul className="space-y-2">
                      {guide.includes.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <CheckCircle className="h-5 w-5 text-emerald-600 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-stone-600">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-emerald-700 transition-colors flex items-center text-lg">
                    <Download className="h-5 w-5 mr-2" />
                    Download Free Guide
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-8 lg:p-12 text-center text-white">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">
            Get Notified of New Resources
          </h2>
          <p className="text-emerald-100 mb-8 text-lg max-w-2xl mx-auto">
            Be the first to know when we release new guides, templates, and wellness resources. 
            Join our community of health-conscious families.
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-stone-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-semibold hover:bg-stone-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GuidesPage
