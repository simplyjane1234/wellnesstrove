import React, { useState } from 'react'
import { ArrowLeft, Clock, Share2, Bookmark, ChevronDown, ChevronUp } from 'lucide-react'

interface HydrationArticleProps {
  onBack: () => void
}

const HydrationArticle: React.FC<HydrationArticleProps> = ({ onBack }) => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "How much water should I drink each day?",
      answer: "Most adults benefit from around 2–3 litres daily, though exact needs depend on your size, activity level, and climate."
    },
    {
      question: "Can drinking too much water be harmful?",
      answer: "Yes. Overhydration can dilute sodium in the blood, which may lead to hyponatraemia. This is rare but more likely if you drink large amounts without replacing electrolytes after heavy sweating."
    },
    {
      question: "Is coconut water a good hydrator?",
      answer: "Yes. It provides potassium and magnesium, making it useful after light activity. For intense exercise, you may still need extra sodium."
    },
    {
      question: "When is the best time to drink water?",
      answer: "Start with a glass in the morning, sip regularly through the day, and focus on hydration before, during, and after exercise."
    },
    {
      question: "Is tap water safe to drink?",
      answer: "In most developed countries it is safe, but filtration can improve taste and reduce impurities like chlorine, metals, and microplastics."
    }
  ]

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center text-emerald-600 hover:text-emerald-700 transition-colors mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Articles
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                Nutrition
              </span>
              <div className="flex items-center text-stone-500 text-sm">
                <Clock className="h-4 w-4 mr-1" />
                6 min read
              </div>
              <span className="text-stone-500 text-sm">September 14, 2025</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 text-stone-500 hover:text-emerald-600 transition-colors">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 text-stone-500 hover:text-emerald-600 transition-colors">
                <Bookmark className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src="https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/geminigeneratedimagem9u4o9m9u4o9m9u4-1757860725104-493930953-1757860725103-126333064.png"
          alt="Optimal hydration setup with water, electrolytes, and natural ingredients"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4 leading-tight">
            Optimal Hydration: How to Stay Energised and Healthy Beyond Just Drinking Water
          </h1>
          <p className="text-xl text-stone-600 leading-relaxed">
            Practical hydration tips with electrolytes and water quality to help you stay energised and focused every day.
          </p>
        </header>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Hydration is vital for your health and energy levels, but it is often misunderstood. We are told to drink eight glasses of water a day, yet many of us still feel tired, sluggish, or suffer from muscle cramps.
          </p>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            This article explores simple hydration tips that go beyond water alone, focusing on electrolytes, the best time to drink water, and water quality. By paying attention to these factors, you can boost your energy, focus, and overall wellbeing.
          </p>

          <p className="text-lg text-stone-700 leading-relaxed mb-8">
            The truth is, staying hydrated is not just about how much water you drink. It is about hydration with electrolytes, timing your water intake, and even considering the quality of your water.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            Why Electrolytes Matter for Hydration and Wellness
          </h2>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Electrolytes are minerals like sodium, potassium, and magnesium that help your body function. They carry electric signals that control your muscles, nerves, and heart. When you sweat from exercise, hot weather, or stress, you lose more than just water. You lose electrolytes too.
          </p>

          <p className="text-lg text-stone-700 leading-relaxed mb-8">
            Drinking only plain water after sweating heavily can actually dilute your electrolyte levels, leading to fatigue or, in rare cases, a condition called hyponatraemia (dangerously low sodium levels).
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            Best Sources of Electrolytes
          </h3>

          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-2xl mr-3">💧</span>
                <div>
                  <strong className="text-stone-800">Electrolyte Drinks or Powders:</strong>
                  <span className="text-stone-700"> Quick and effective. Look for products with a balanced mix of sodium, potassium, and magnesium, and without too much added sugar.</span>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-3">🍌</span>
                <div>
                  <strong className="text-stone-800">Natural Foods:</strong>
                  <span className="text-stone-700"> Bananas are great for potassium. Avocados and spinach give you both potassium and magnesium. Coconut water is also a natural, low-sugar option packed with potassium.</span>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-3">🧂</span>
                <div>
                  <strong className="text-stone-800">DIY Electrolyte Drink:</strong>
                  <span className="text-stone-700"> Mix water with a pinch of sea salt and a squeeze of lemon or lime. It is cheap, easy, and works well for light to moderate rehydration.</span>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            The Best Time to Drink Water for Maximum Benefits
          </h2>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Hydration is not just about how much water you drink. It is also about when you drink it. Gulping down a litre of water all at once does not hydrate you as well as sipping regularly throughout the day.
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            Top Hydration Timing Tips:
          </h3>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-2xl mr-3">☀️</span>
                <div>
                  <strong className="text-stone-800">Morning Boost:</strong>
                  <span className="text-stone-700"> Drink a glass of water as soon as you wake up. You have gone 7–8 hours without fluids, and this helps jumpstart your metabolism and digestion.</span>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-3">🍽️</span>
                <div>
                  <strong className="text-stone-800">Before Meals:</strong>
                  <span className="text-stone-700"> Have a glass 30 minutes before eating to support digestion and avoid overeating.</span>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-3">🏃‍♂️</span>
                <div>
                  <strong className="text-stone-800">Around Exercise:</strong>
                  <span className="text-stone-700"> Hydrate before, during, and after workouts. Drink 400–600ml a few hours before, then 150–350ml every 10–15 minutes during activity. Afterwards, rehydrate with water or an electrolyte drink.</span>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-3">🍬</span>
                <div>
                  <strong className="text-stone-800">When You Feel Hungry:</strong>
                  <span className="text-stone-700"> Sometimes, thirst feels like hunger. Try drinking a glass of water and wait a few minutes before reaching for a snack.</span>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            Water Quality and Hydration: What You Need to Know
          </h2>

          <p className="text-lg text-stone-700 leading-relaxed mb-8">
            What is in your water matters just as much as how much you drink. Tap water often contains chlorine, lead, or other impurities, depending on where you live. Over time, these can affect your health and hydration.
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            How to Improve Water Quality
          </h3>

          <div className="bg-stone-100 border-l-4 border-stone-500 p-6 mb-8">
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="text-2xl mr-3">🚰</span>
                <div>
                  <strong className="text-stone-800">Home Filtration:</strong>
                  <span className="text-stone-700"> Installing a water filter is a smart investment for better health. Options include jug filters, under-sink systems, and whole-house filters.</span>
                </div>
              </div>
              
              <div className="flex items-start">
                <span className="text-2xl mr-3">💦</span>
                <div>
                  <strong className="text-stone-800">Choose Quality Bottled Water:</strong>
                  <span className="text-stone-700"> If you prefer bottled, look for brands with transparent sourcing and purification standards.</span>
                </div>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            Final Thoughts: Hydration is More Than Just Drinking Water
          </h2>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            To feel your best, it is time to move beyond the "just drink more water" advice. Smart hydration includes:
          </p>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-8">
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">✅</span>
                <span className="text-stone-700">Electrolytes to support muscle and nerve function</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">✅</span>
                <span className="text-stone-700">Consistent timing throughout the day</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">✅</span>
                <span className="text-stone-700">Clean, high-quality water</span>
              </div>
            </div>
          </div>

          <p className="text-lg text-stone-700 leading-relaxed mb-12">
            When you follow these simple hydration tips, water becomes a powerful tool for better energy, performance, and wellbeing, not just another task on your to-do list.
          </p>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 border-t border-stone-200 pt-12">
          <h2 className="text-2xl font-bold text-stone-800 mb-8">FAQs About Hydration</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-stone-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left bg-white hover:bg-stone-50 transition-colors flex items-center justify-between"
                >
                  <span className="font-semibold text-stone-800">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-stone-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-stone-500" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 py-4 bg-stone-50 border-t border-stone-200">
                    <p className="text-stone-700">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

export default HydrationArticle
