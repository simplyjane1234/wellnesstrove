import React from 'react'
import { ArrowLeft, Clock, Share2, ShoppingBag, Calendar, Moon, Lightbulb, Heart, Smartphone, CheckCircle } from 'lucide-react'

interface BedtimeRoutineArticleProps {
  onBack: () => void
}

const BedtimeRoutineArticle: React.FC<BedtimeRoutineArticleProps> = ({ onBack }) => {
  const productRecommendations = [
    {
      category: "Lighting & Atmosphere",
      products: [
        { name: "Himalayan Salt Lamp", description: "Natural warm glow for evening relaxation" },
        { name: "Smart Dimmable Bulbs", description: "Adjustable lighting to support circadian rhythm" },
        { name: "Essential Oil Diffuser", description: "Aromatherapy for a calming bedroom environment" }
      ]
    },
    {
      category: "Mindfulness & Relaxation",
      products: [
        { name: "Yoga Mat", description: "For gentle bedtime stretches and relaxation" },
        { name: "Sleep App Subscription", description: "Guided meditations and sleep stories" },
        { name: "Guided Sleep Journal", description: "Structured journaling for mental clarity" },
        { name: "Herbal Bedtime Tea", description: "Chamomile and lavender blends for relaxation" }
      ]
    },
    {
      category: "Sleep Environment",
      products: [
        { name: "Cooling Weighted Blanket", description: "Temperature-regulating comfort for better sleep" },
        { name: "Memory Foam Pillow", description: "Supportive pillow for optimal neck alignment" },
        { name: "Bamboo Pyjamas", description: "Breathable, moisture-wicking sleepwear" },
        { name: "White Noise Machine", description: "Consistent background sound for deeper sleep" }
      ]
    },
    {
      category: "Sleep Technology",
      products: [
        { name: "Smart Sleep Tracker", description: "Monitor sleep patterns and wake during light sleep" },
        { name: "Sunrise Alarm Clock", description: "Natural light simulation for gentle wake-ups" },
        { name: "E-reader with Warm Light", description: "Screen-free reading with adjustable lighting" }
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center text-emerald-600 hover:text-emerald-700 transition-colors mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Articles
          </button>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              Wellness
            </span>
            <button className="text-stone-400 hover:text-emerald-600 transition-colors">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Title and Meta */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6 leading-tight">
            Creating a Calming Bedtime Routine for Better Sleep
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-stone-600 mb-8">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              <span>March 12, 2024</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>6 min read</span>
            </div>
          </div>
          <img
            src="https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/unnamed-1757787854418-253999692-1757787854417-226061358.png"
            alt="Peaceful bedtime scene with calming atmosphere for better sleep"
            className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
          />
        </header>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-stone-700 leading-relaxed mb-8">
            In our fast-paced world, sleep often feels like the first thing sacrificed in the name of productivity. Yet research shows that a structured, calming bedtime routine is one of the most effective ways to improve sleep quality. Small, intentional rituals signal to your body that it is time to unwind, making it easier to fall asleep and stay asleep.
          </p>

          <div className="bg-emerald-50 rounded-xl p-6 mb-12">
            <h2 className="text-2xl font-bold text-stone-800 mb-4 flex items-center">
              <Moon className="h-6 w-6 mr-3 text-emerald-600" />
              Your 5-Step Bedtime Routine
            </h2>
            <p className="text-stone-700">
              Follow these evidence-based steps to create a personalized routine that works for your lifestyle and sleep goals.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6 flex items-center">
            <Lightbulb className="h-6 w-6 mr-3 text-emerald-600" />
            Step 1: Dim the Lights and Set the Atmosphere
          </h2>
          <p className="text-stone-700 leading-relaxed mb-6">
            Light strongly influences your circadian rhythm (your body's internal clock). As bedtime approaches, reduce exposure to bright lights and blue light from screens.
          </p>
          <p className="text-stone-700 leading-relaxed mb-8">
            Consider swapping out harsh bulbs for a <strong>Himalayan salt lamp</strong> or <strong>smart dimmable bulbs</strong>, which create a warm glow perfect for relaxation. Pair that with an <strong>essential oil diffuser</strong> and lavender blend, and you have instantly set the stage for better rest.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6 flex items-center">
            <Heart className="h-6 w-6 mr-3 text-emerald-600" />
            Step 2: Embrace Mindful Rituals
          </h2>
          <p className="text-stone-700 leading-relaxed mb-6">
            Mindfulness techniques reduce stress hormones like cortisol and prepare your nervous system for rest.
          </p>
          <p className="text-stone-700 leading-relaxed mb-8">
            Try gentle stretches on a <strong>yoga mat</strong>, followed by 5–10 minutes of meditation with a <strong>sleep app</strong>. If racing thoughts keep you awake, a <strong>guided sleep journal</strong> can help you offload them before bed. A soothing <strong>herbal bedtime tea</strong> can also become a nightly ritual that your body associates with winding down.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6 flex items-center">
            <Moon className="h-6 w-6 mr-3 text-emerald-600" />
            Step 3: Optimise the Sleep Environment
          </h2>
          <p className="text-stone-700 leading-relaxed mb-6">
            Your bedroom should feel like a sanctuary dedicated to rest. Research highlights temperature, noise, and comfort as key drivers of sleep quality.
          </p>
          <p className="text-stone-700 leading-relaxed mb-8">
            A <strong>cooling weighted blanket</strong>, <strong>memory foam pillow</strong>, and breathable <strong>bamboo pyjamas</strong> reduce tossing and turning. If outside noise is an issue, a <strong>white noise machine</strong> can create a consistent, calming background sound.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6 flex items-center">
            <CheckCircle className="h-6 w-6 mr-3 text-emerald-600" />
            Step 4: Build Consistency
          </h2>
          <p className="text-stone-700 leading-relaxed mb-6">
            Your body thrives on rhythm. Going to bed and waking up at roughly the same time each day reinforces your circadian clock.
          </p>
          <p className="text-stone-700 leading-relaxed mb-8">
            To support this, use a <strong>smart sleep tracker</strong> that gently nudges you awake during light sleep or a <strong>sunrise alarm clock</strong> that mimics natural daylight. Pairing these with a cup of herbal tea or a diffuser set on a timer can strengthen the routine.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6 flex items-center">
            <Smartphone className="h-6 w-6 mr-3 text-emerald-600" />
            Step 5: Digital Wind-Down
          </h2>
          <p className="text-stone-700 leading-relaxed mb-6">
            Screens stimulate the brain, making it harder to drift off. Replace late-night scrolling with reading on an <strong>e-reader with warm light</strong> or enjoying a calming <strong>herbal bedtime tea</strong>.
          </p>
          <p className="text-stone-700 leading-relaxed mb-8">
            By creating a tech-free buffer before bed, you allow your mind to settle naturally.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6">Final Thoughts</h2>
          <p className="text-stone-700 leading-relaxed mb-6">
            Improving your sleep is not about drastic changes. It is about layering small, science-backed habits that gently guide your body into rest mode.
          </p>
          <p className="text-stone-700 leading-relaxed mb-8">
            Whether it is slipping into soft pyjamas, journaling your thoughts, or waking with a sunrise alarm, these small steps can transform how you feel each morning.
          </p>
        </div>

        {/* Product Recommendations Section */}
        <div className="mt-16 bg-emerald-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-stone-800 mb-6 flex items-center">
            <ShoppingBag className="h-6 w-6 mr-3 text-emerald-600" />
            Recommended Products for Better Sleep
          </h2>
          <p className="text-stone-600 mb-8">
            Transform your bedtime routine with these carefully selected products that support each step of your sleep journey.
          </p>
          
          <div className="space-y-8">
            {productRecommendations.map((category, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-emerald-100">
                <h3 className="font-bold text-stone-800 mb-4 text-lg">{category.category}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.products.map((product, productIndex) => (
                    <div key={productIndex} className="border border-stone-200 rounded-lg p-4 hover:border-emerald-200 transition-colors">
                      <h4 className="font-semibold text-stone-800 mb-2">{product.name}</h4>
                      <p className="text-stone-600 text-sm">{product.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-white rounded-lg border border-emerald-200">
            <p className="text-sm text-stone-600 italic">
              <strong>Note:</strong> Product recommendations are based on sleep research and user reviews. Individual results may vary. Consult with a healthcare provider for persistent sleep issues.
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-stone-200">
          <div className="flex flex-wrap gap-2">
            {['Sleep Hygiene', 'Bedtime Routine', 'Wellness', 'Mindfulness', 'Sleep Environment', 'Circadian Rhythm', 'Digital Detox'].map((tag) => (
              <span key={tag} className="text-sm text-stone-600 bg-stone-100 px-3 py-1 rounded-full">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

export default BedtimeRoutineArticle
