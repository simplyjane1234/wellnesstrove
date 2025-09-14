import React from 'react'
import { Heart, Users, BookOpen, Award, Mail, Linkedin, Twitter } from 'lucide-react'

const AboutPage: React.FC = () => {
  const teamMembers = [
    {
      name: "Dr. Sarah Chen",
      role: "Founder & Nutrition Expert",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      bio: "Registered Dietitian with 10+ years of experience in family nutrition and wellness coaching.",
      credentials: ["PhD in Nutritional Sciences", "Registered Dietitian", "Certified Wellness Coach"]
    },
    {
      name: "Maria Rodriguez",
      role: "Wellness Writer & Mom of 3",
      image: "https://images.unsplash.com/photo-1494790108755-2616c9c0b8b4?w=300&h=300&fit=crop&crop=face",
      bio: "Passionate about making wellness accessible to busy families through practical, evidence-based content.",
      credentials: ["MS in Health Psychology", "Certified Mindfulness Instructor", "Family Wellness Specialist"]
    },
    {
      name: "Jennifer Park",
      role: "Child Development Specialist",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
      bio: "Dedicated to helping families create healthy habits that children can carry into adulthood.",
      credentials: ["MEd in Child Development", "Pediatric Nutrition Specialist", "Parent Educator"]
    }
  ]

  return (
    <div className="py-12 bg-stone-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-stone-800 mb-6">About Wellness Trove</h1>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto leading-relaxed">
            We believe that wellness isn't about perfection—it's about progress, compassion, and finding what works for your unique family.
          </p>
        </div>

        {/* Our Story */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-stone-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-stone-600 leading-relaxed">
                <p>
                  Wellness Trove was born from a simple realization: most wellness advice feels overwhelming, 
                  unrealistic, or disconnected from the realities of busy family life. As parents, professionals, 
                  and wellness experts ourselves, we experienced firsthand the frustration of trying to implement 
                  "perfect" health routines while juggling work, children, and daily responsibilities.
                </p>
                <p>
                  In 2023, we decided to create something different—a resource that honors the complexity of 
                  real life while providing evidence-based guidance that actually works. We believe that small, 
                  sustainable changes can lead to profound transformations in how families feel, function, and thrive.
                </p>
                <p>
                  Today, Wellness Trove serves thousands of families worldwide, providing practical nutrition advice, 
                  gentle wellness practices, and family-focused lifestyle content that meets you exactly where you are 
                  on your wellness journey.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500&h=400&fit=crop"
                alt="Family wellness moment"
                className="rounded-xl shadow-lg"
              />
              <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white p-6 rounded-xl shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold">10,000+</div>
                  <div className="text-sm opacity-90">Families Served</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 text-center shadow-sm">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-4">Evidence-Based</h3>
            <p className="text-stone-600">
              Every piece of advice we share is grounded in scientific research and reviewed by qualified professionals.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-sm">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-4">Family-Focused</h3>
            <p className="text-stone-600">
              We understand that wellness looks different for every family, and we provide flexible solutions that adapt to your needs.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 text-center shadow-sm">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-8 w-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-stone-800 mb-4">Practical</h3>
            <p className="text-stone-600">
              Our content is designed for real life—no perfect kitchens, unlimited time, or expensive supplements required.
            </p>
          </div>
        </div>

        {/* Meet Our Team */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-stone-600 max-w-2xl mx-auto">
              Our diverse team of experts brings together decades of experience in nutrition, wellness, 
              child development, and family health.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl p-8 text-center shadow-sm">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-bold text-stone-800 mb-2">{member.name}</h3>
                <p className="text-emerald-600 font-semibold mb-4">{member.role}</p>
                <p className="text-stone-600 text-sm mb-4">{member.bio}</p>
                <div className="space-y-1">
                  {member.credentials.map((credential, credIndex) => (
                    <div key={credIndex} className="flex items-center justify-center">
                      <Award className="h-4 w-4 text-emerald-600 mr-2" />
                      <span className="text-xs text-stone-500">{credential}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Approach */}
        <div className="bg-gradient-to-r from-emerald-50 to-stone-100 rounded-2xl p-8 lg:p-12 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-stone-800 mb-4">Our Approach to Wellness</h2>
            <p className="text-lg text-stone-600 max-w-3xl mx-auto">
              We believe in gentle, sustainable wellness practices that honor your family's unique needs and circumstances.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">What We Believe</h3>
              <ul className="space-y-3 text-stone-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3 mt-2"></div>
                  Progress over perfection—small steps lead to lasting change
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3 mt-2"></div>
                  Wellness should enhance your life, not complicate it
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3 mt-2"></div>
                  Every family's wellness journey is unique and valid
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-emerald-600 rounded-full mr-3 mt-2"></div>
                  Sustainable habits are built through compassion, not criticism
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-stone-800 mb-4">What We Don't Do</h3>
              <ul className="space-y-3 text-stone-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2"></div>
                  Promote restrictive diets or extreme lifestyle changes
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2"></div>
                  Shame or judge different approaches to wellness
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2"></div>
                  Recommend expensive supplements or products unnecessarily
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mr-3 mt-2"></div>
                  Provide one-size-fits-all solutions
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Connect With Us */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 text-center">
          <h2 className="text-3xl font-bold text-stone-800 mb-4">Connect With Us</h2>
          <p className="text-lg text-stone-600 mb-8 max-w-2xl mx-auto">
            We'd love to hear from you! Whether you have questions, feedback, or just want to share your wellness journey, 
            we're here to support you.
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="bg-emerald-100 p-3 rounded-full hover:bg-emerald-200 transition-colors">
              <Mail className="h-6 w-6 text-emerald-600" />
            </a>
            <a href="#" className="bg-emerald-100 p-3 rounded-full hover:bg-emerald-200 transition-colors">
              <Twitter className="h-6 w-6 text-emerald-600" />
            </a>
            <a href="#" className="bg-emerald-100 p-3 rounded-full hover:bg-emerald-200 transition-colors">
              <Linkedin className="h-6 w-6 text-emerald-600" />
            </a>
          </div>
          
          <button className="bg-emerald-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
            Get In Touch
          </button>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
