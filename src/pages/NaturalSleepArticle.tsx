import React from 'react'
import { ArrowLeft, Moon, Lightbulb, Heart, Home, Clock, Smartphone } from 'lucide-react'

interface NaturalSleepArticleProps {
  onBack: () => void
}

const NaturalSleepArticle: React.FC<NaturalSleepArticleProps> = ({ onBack }) => {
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
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-8">
            <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium mb-4">
              Wellness
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-6 leading-tight">
              Natural Sleep Solutions for Better Rest
            </h1>
            <p className="text-xl text-stone-600 mb-8 max-w-3xl mx-auto">
              Evidence-based natural approaches to improve sleep quality without relying on medications or supplements.
            </p>
            <div className="flex items-center justify-center text-stone-500 text-sm space-x-4">
              <span>September 15, 2025</span>
              <span>•</span>
              <span>7 min read</span>
            </div>
          </div>
          
          <img
            src="https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/geminigeneratedimage3lhlnq3lhlnq3lhl-1757865271100-51604488-1757865271099-608058601.png"
            alt="Peaceful bedroom setup with soft lighting and comfortable bedding"
            className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          {/* Introduction */}
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-lg mb-8">
            <p className="text-stone-700 leading-relaxed mb-4">
              Struggling with poor sleep or restless nights? You are not alone. Research shows that a calming bedtime routine is one of the most effective and natural ways to improve sleep quality. Establishing consistent night-time rituals not only helps you fall asleep faster but also promotes deeper, more restorative rest.
            </p>
            <p className="text-stone-700 leading-relaxed">
              This guide covers practical sleep hygiene tips and proven bedtime routine ideas you can start using tonight.
            </p>
          </div>

          {/* Step 1 */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-600 rounded-full p-3 mr-4">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-stone-800">Step 1: Set the Atmosphere for Sleep</h2>
            </div>
            
            <p className="text-stone-700 leading-relaxed mb-6">
              Light is one of the strongest cues for your body's sleep-wake cycle, also known as the circadian rhythm. Bright lights and screen exposure trick the brain into staying alert, making it harder to unwind.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mb-4">To create a relaxing sleep environment:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Dim harsh lights at least an hour before bed</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Use a Himalayan salt lamp or smart dimmable bulb for a warm glow</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Try an essential oil diffuser with lavender or chamomile to calm the mind</span>
              </li>
            </ul>

            <p className="text-stone-700 leading-relaxed italic">
              These small environmental changes help signal to your body that it is time to sleep.
            </p>
          </div>

          {/* Step 2 */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-600 rounded-full p-3 mr-4">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-stone-800">Step 2: Add Mindful Bedtime Practices</h2>
            </div>
            
            <p className="text-stone-700 leading-relaxed mb-6">
              Mindfulness reduces stress hormones and prepares your nervous system for rest. A simple night-time routine can help you switch off from the day's worries.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mb-4">Consider adding:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Gentle yoga stretches on a yoga mat</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">A short session with a meditation app</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Journalling thoughts or to-dos in a sleep journal</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">A warm cup of herbal bedtime tea to soothe the senses</span>
              </li>
            </ul>

            <p className="text-stone-700 leading-relaxed italic">
              These mindful rituals slow your heart rate, reduce anxiety, and make drifting off easier.
            </p>
          </div>

          {/* Step 3 */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-600 rounded-full p-3 mr-4">
                <Home className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-stone-800">Step 3: Make Your Bedroom Sleep-Friendly</h2>
            </div>
            
            <p className="text-stone-700 leading-relaxed mb-6">
              A comfortable bedroom is the foundation of good sleep hygiene. Temperature, bedding, and noise all play a role in how well you rest.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mb-4">Optimise your space with:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">A cooling weighted blanket for gentle, soothing pressure</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">A memory foam pillow to support proper spinal alignment</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Breathable bamboo pyjamas for comfort and temperature control</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">A white noise machine to block disruptive sounds</span>
              </li>
            </ul>

            <p className="text-stone-700 leading-relaxed italic">
              By removing discomfort and distractions, you increase your chances of staying asleep through the night.
            </p>
          </div>

          {/* Step 4 */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-600 rounded-full p-3 mr-4">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-stone-800">Step 4: Keep to a Consistent Rhythm</h2>
            </div>
            
            <p className="text-stone-700 leading-relaxed mb-6">
              Consistency is key to regulating your body clock. Going to bed and waking at the same time every day makes it easier to fall asleep naturally.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mb-4">Tools that can help include:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">A smart sleep tracker to monitor your sleep cycles</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">A sunrise alarm clock that mimics natural daylight for gentle waking</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Evening cues like herbal tea or diffuser scents to reinforce routine</span>
              </li>
            </ul>

            <p className="text-stone-700 leading-relaxed italic">
              This kind of regular rhythm trains your body to expect rest at predictable times.
            </p>
          </div>

          {/* Step 5 */}
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="bg-emerald-600 rounded-full p-3 mr-4">
                <Smartphone className="h-6 w-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-stone-800">Step 5: Switch Off Screens Early</h2>
            </div>
            
            <p className="text-stone-700 leading-relaxed mb-6">
              Blue light from phones, tablets, and laptops suppresses melatonin, the hormone that signals your body it is time to sleep.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mb-4">Healthier alternatives include:</h3>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Reading on an e-reader with warm light instead of scrolling social media</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Listening to calming music or an audiobook</span>
              </li>
              <li className="flex items-start">
                <span className="bg-emerald-100 text-emerald-700 rounded-full w-6 h-6 flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">•</span>
                <span className="text-stone-700">Enjoying a caffeine-free tea before bed</span>
              </li>
            </ul>

            <p className="text-stone-700 leading-relaxed italic">
              Switching off from screens creates mental space for relaxation and sleep.
            </p>
          </div>

          {/* Final Thoughts */}
          <div className="bg-stone-100 rounded-xl p-8 mb-12">
            <div className="flex items-center mb-4">
              <Moon className="h-6 w-6 text-emerald-600 mr-3" />
              <h2 className="text-2xl font-bold text-stone-800">Final Thoughts</h2>
            </div>
            
            <p className="text-stone-700 leading-relaxed mb-4">
              Creating a bedtime routine is not about strict rules but about sending the right signals to your body. Whether it is dimming the lights, slipping into soft pyjamas, or journalling at night, these habits build powerful associations with rest.
            </p>
            
            <p className="text-stone-700 leading-relaxed">
              By practising good sleep hygiene and making small, intentional changes, you can improve sleep quality, wake up refreshed, and enjoy better overall wellbeing.
            </p>
          </div>

          {/* Call to Action */}
          <div className="text-center bg-emerald-50 rounded-xl p-8">
            <h3 className="text-xl font-semibold text-stone-800 mb-4">Ready to Transform Your Sleep?</h3>
            <p className="text-stone-600 mb-6">
              Start with just one or two of these natural sleep solutions tonight and gradually build your perfect bedtime routine.
            </p>
            <button
              onClick={onBack}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            >
              Explore More Wellness Articles
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NaturalSleepArticle
