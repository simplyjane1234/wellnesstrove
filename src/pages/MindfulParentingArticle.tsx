import React, { useState } from 'react'
import { ArrowLeft, Clock, Share2, Bookmark, ChevronDown, ChevronUp } from 'lucide-react'

interface MindfulParentingArticleProps {
  onBack: () => void
}

const MindfulParentingArticle: React.FC<MindfulParentingArticleProps> = ({ onBack }) => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  const faqs = [
    {
      question: "How do I stay calm when my child is having a meltdown?",
      answer: "Take deep breaths, remind yourself that this is temporary, and focus on staying present. Your calm energy will help your child regulate their emotions more quickly."
    },
    {
      question: "What if I lose my temper despite trying to be mindful?",
      answer: "It's normal and human. Acknowledge your mistake, apologise if needed, and use it as a learning moment. Self-compassion is key to sustainable mindful parenting."
    },
    {
      question: "How can I practise mindfulness with very young children?",
      answer: "Use simple techniques like breathing together, naming emotions, or doing body scans. Even toddlers can learn basic mindfulness through play and routine."
    },
    {
      question: "Is mindful parenting the same as permissive parenting?",
      answer: "No. Mindful parenting still includes boundaries and discipline, but approaches them with awareness, empathy, and conscious responses rather than reactive punishment."
    },
    {
      question: "How long does it take to see results from mindful parenting?",
      answer: "Some benefits like reduced stress can be immediate, whilst deeper changes in family dynamics may take weeks or months of consistent practice."
    }
  ]

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="flex items-center text-emerald-600 hover:text-emerald-700 transition-colours mb-4"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Articles
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
                Kids & Family
              </span>
              <div className="flex items-center text-stone-500 text-sm">
                <Clock className="h-4 w-4 mr-1" />
                8 min read
              </div>
              <span className="text-stone-500 text-sm">December 15, 2024</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 text-stone-500 hover:text-emerald-600 transition-colours">
                <Share2 className="h-5 w-5" />
              </button>
              <button className="p-2 text-stone-500 hover:text-emerald-600 transition-colours">
                <Bookmark className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src="https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/geminigeneratedimageh0dfwhh0dfwhh0df-1757863997386-264817145-1757863997385-860986742.png"
          alt="Mindful parenting moment with parent and child in peaceful interaction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4 leading-tight">
            Mindful Parenting Techniques: Simple Strategies to Stay Calm and Present During Challenging Moments
          </h1>
          <p className="text-xl text-stone-600 leading-relaxed">
            Practical mindful parenting strategies to reduce stress, stay calm during tantrums, and build stronger connections with your child.
          </p>
        </header>

        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Parenting can be incredibly rewarding, but it also brings stress, frustration, and emotional challenges. Between tantrums, sibling fights, bedtime battles, and endless "why" questions, it's no wonder many parents feel overwhelmed. Mindful parenting techniques provide practical tools to stay calm, compassionate, and present—helping both parent and child thrive.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            What is Mindful Parenting?
          </h2>

          <p className="text-lg text-stone-700 leading-relaxed mb-8">
            Mindful parenting means bringing your full awareness to interactions with your child. It involves noticing your own emotions before reacting, listening with patience, and being present in the moment instead of running on autopilot. Rather than trying to control every situation, mindful parenting encourages empathy and conscious responses.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            Mindful Parenting Strategies to Stay Calm and Present
          </h2>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            1. Pause Before Reacting
          </h3>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            When your child pushes your buttons, your nervous system may jump into "fight or flight." Taking a few deep breaths before responding helps you reset and choose calm over anger.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
            <p className="text-stone-700">
              📖 <strong>Everyday Blessings: The Inner Work of Mindful Parenting</strong> by Jon Kabat-Zinn emphasises pausing as the cornerstone of mindful awareness.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            2. Practise Single-Tasking
          </h3>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Children can sense distraction. Putting down your phone and giving them full attention, even briefly, builds connection and reduces conflict.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
            <p className="text-stone-700">
              📖 Inspired by <strong>The Awakened Family</strong> by Dr. Shefali Tsabary, which encourages conscious presence in daily life.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            3. Name Your Emotions Out Loud
          </h3>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            By saying, "I feel frustrated, so I need to take a breath," you show emotional awareness and model healthy coping for your child.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
            <p className="text-stone-700">
              📖 Backed by <strong>The Whole-Brain Child</strong> by Daniel J. Siegel and Tina Payne Bryson, which teaches the "name it to tame it" strategy.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            4. Use Grounding Techniques
          </h3>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Simple mindfulness practices help both parent and child stay present:
          </p>

          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 mb-8">
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">•</span>
                <span className="text-stone-700">Take five slow breaths together</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">•</span>
                <span className="text-stone-700">Notice five things you can see, four you can touch, three you can hear, two you can smell, one you can taste</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">•</span>
                <span className="text-stone-700">Place a hand over your heart and feel your breath</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
            <p className="text-stone-700">
              📖 Drawn from <strong>Planting Seeds: Practising Mindfulness with Children</strong> by Thich Nhat Hanh.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            5. Reframe the Situation
          </h3>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Instead of "my child is being difficult," shift to "my child is having a hard time." This reframing reduces conflict and opens space for empathy.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
            <p className="text-stone-700">
              📖 Highlighted in <strong>Peaceful Parent, Happy Kids</strong> by Dr. Laura Markham, which focuses on connection over punishment.
            </p>
          </div>

          <h3 className="text-xl font-semibold text-stone-800 mb-6">
            6. Practise Daily Self-Care
          </h3>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            You cannot pour from an empty cup. Small acts of self-care—like a short walk, journaling, or mindful tea breaks—help you stay grounded as a parent.
          </p>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8">
            <p className="text-stone-700">
              📖 Reinforced by Kristen Neff's <strong>Self-Compassion</strong>, which shows how caring for yourself enables you to care for others.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            Benefits of Mindful Parenting
          </h2>

          <p className="text-lg text-stone-700 leading-relaxed mb-6">
            Practising mindfulness in parenting offers lasting benefits:
          </p>

          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6 mb-8">
            <div className="space-y-3">
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">✅</span>
                <span className="text-stone-700">Stronger parent-child connection</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">✅</span>
                <span className="text-stone-700">Improved emotional regulation for both parent and child</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">✅</span>
                <span className="text-stone-700">Reduced household stress</span>
              </div>
              <div className="flex items-center">
                <span className="text-emerald-600 mr-3">✅</span>
                <span className="text-stone-700">Greater resilience in everyday challenges</span>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            Final Thoughts on Staying Calm as a Parent
          </h2>

          <p className="text-lg text-stone-700 leading-relaxed mb-12">
            Parenting will always bring challenges, but with mindful techniques, you can navigate tough moments with greater patience and peace. By pausing, breathing, and staying present, you create a nurturing environment that benefits both you and your child.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mb-6 mt-12">
            Recommended Reading on Mindful Parenting
          </h2>

          <div className="bg-stone-100 border border-stone-200 rounded-lg p-6 mb-12">
            <div className="space-y-4">
              <div className="border-b border-stone-200 pb-3">
                <h4 className="font-semibold text-stone-800 mb-1">Everyday Blessings: The Inner Work of Mindful Parenting</h4>
                <p className="text-stone-600 text-sm">Jon Kabat-Zinn & Myla Kabat-Zinn</p>
              </div>
              <div className="border-b border-stone-200 pb-3">
                <h4 className="font-semibold text-stone-800 mb-1">The Awakened Family</h4>
                <p className="text-stone-600 text-sm">Dr. Shefali Tsabary</p>
              </div>
              <div className="border-b border-stone-200 pb-3">
                <h4 className="font-semibold text-stone-800 mb-1">The Whole-Brain Child</h4>
                <p className="text-stone-600 text-sm">Daniel J. Siegel & Tina Payne Bryson</p>
              </div>
              <div className="border-b border-stone-200 pb-3">
                <h4 className="font-semibold text-stone-800 mb-1">Planting Seeds: Practising Mindfulness with Children</h4>
                <p className="text-stone-600 text-sm">Thich Nhat Hanh</p>
              </div>
              <div className="border-b border-stone-200 pb-3">
                <h4 className="font-semibold text-stone-800 mb-1">Peaceful Parent, Happy Kids</h4>
                <p className="text-stone-600 text-sm">Dr. Laura Markham</p>
              </div>
              <div>
                <h4 className="font-semibold text-stone-800 mb-1">Self-Compassion</h4>
                <p className="text-stone-600 text-sm">Kristen Neff</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16 border-t border-stone-200 pt-12">
          <h2 className="text-2xl font-bold text-stone-800 mb-8">FAQs About Mindful Parenting</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-stone-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 text-left bg-white hover:bg-stone-50 transition-colours flex items-center justify-between"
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

export default MindfulParentingArticle
