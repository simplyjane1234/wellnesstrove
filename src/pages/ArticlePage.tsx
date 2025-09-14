import React from 'react'
import { ArrowLeft, Clock, Share2, BookOpen, Calendar } from 'lucide-react'

interface ArticlePageProps {
  onBack: () => void
}

const ArticlePage: React.FC<ArticlePageProps> = ({ onBack }) => {
  const recommendedBooks = [
    {
      title: "Everyday Blessings: The Inner Work of Mindful Parenting",
      authors: "Jon Kabat-Zinn & Myla Kabat-Zinn",
      description: "Practical mindfulness practices for staying calm and connected in daily family life."
    },
    {
      title: "The Awakened Family",
      authors: "Dr. Shefali Tsabary",
      description: "A guide to becoming a conscious parent who responds with presence rather than control."
    },
    {
      title: "The Whole-Brain Child",
      authors: "Daniel J. Siegel & Tina Payne Bryson",
      description: "Neuroscience-based strategies for helping kids manage emotions and build resilience."
    },
    {
      title: "Planting Seeds: Practicing Mindfulness with Children",
      authors: "Thich Nhat Hanh",
      description: "Gentle mindfulness exercises that parents and children can practice together."
    },
    {
      title: "Peaceful Parent, Happy Kids",
      authors: "Dr. Laura Markham",
      description: "How to build connection, empathy, and cooperation instead of resorting to punishment."
    },
    {
      title: "Self-Compassion",
      authors: "Kristen Neff",
      description: "Techniques for treating yourself with kindness, essential for sustainable parenting."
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
              Kids & Family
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
            6 Simply Mindful Parenting Techniques to Stay Calm and Present During those Challenging Moments
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-stone-600 mb-8">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-2" />
              <span>September 14, 2025</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              <span>8 min read</span>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&h=400&fit=crop"
            alt="Parent and child practicing mindfulness together"
            className="w-full h-64 md:h-80 object-cover rounded-xl shadow-lg"
          />
        </header>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-stone-700 leading-relaxed mb-8">
            Parenting is one of the most rewarding journeys in life. It's also one of the most stressful. Between tantrums, sibling squabbles, bedtime battles, and endless "why" questions, it's easy to lose patience. Mindful parenting offers a way to handle these moments with greater calmness, compassion, and presence, thereby reducing stress for both parent and child.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6">What is Mindful Parenting?</h2>
          <p className="text-stone-700 leading-relaxed mb-8">
            Mindful parenting is about bringing full awareness to your interactions with your child. It means noticing your own emotions before reacting, listening with openness, and being present in the moment rather than distracted or on autopilot. Instead of trying to control every situation, mindful parenting invites you to respond with patience and empathy.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6">Simple Strategies to Stay Calm and Present</h2>

          <h3 className="text-xl font-semibold text-stone-800 mt-10 mb-4">1. Pause Before Reacting</h3>
          <p className="text-stone-700 leading-relaxed mb-4">
            When your child pushes your buttons, your body may leap into "fight or flight" mode. Take a deep breath, pause for three seconds, and notice your feelings before responding. This short reset prevents you from snapping in anger and gives you space to choose a calmer response.
          </p>
          <p className="text-stone-600 italic mb-6">
            Inspired by Jon Kabat-Zinn's <em>Everyday Blessings: The Inner Work of Mindful Parenting</em>, which emphasizes pausing as a core practice of awareness.
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mt-10 mb-4">2. Practice "Single-Tasking"</h3>
          <p className="text-stone-700 leading-relaxed mb-4">
            Children notice when we're distracted. Put the phone down, turn off the TV, and give them your full attention, even if only for a few minutes. This focused presence can defuse conflict and strengthen your bond.
          </p>
          <p className="text-stone-600 italic mb-6">
            Read more about this from <em>The Awakened Family</em> by Dr. Shefali Tsabary, which advocates for conscious presence in daily interactions.
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mt-10 mb-4">3. Name Your Emotions Out Loud</h3>
          <p className="text-stone-700 leading-relaxed mb-4">
            Modeling emotional awareness teaches children that it's okay to have big feelings. Try saying, "I'm feeling frustrated right now, so I need to take a breath." This helps you regulate your own emotions and shows your child healthy coping tools.
          </p>
          <p className="text-stone-600 italic mb-6">
            Daniel J. Siegel and Tina Payne Bryson's <em>The Whole-Brain Child</em> shows how naming emotions ("name it to tame it") helps both adults and children calm the nervous system.
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mt-10 mb-4">4. Use Grounding Techniques</h3>
          <p className="text-stone-700 leading-relaxed mb-4">
            When emotions run high, try simple grounding practices:
          </p>
          <ul className="list-disc pl-6 mb-4 text-stone-700 space-y-2">
            <li>Take five slow breaths together.</li>
            <li>Notice five things you can see, four you can touch, three you can hear, two you can smell, and one you can taste.</li>
            <li>Place a hand over your heart and feel your breath.</li>
          </ul>
          <p className="text-stone-700 leading-relaxed mb-4">
            These techniques shift focus from stress to the present moment.
          </p>
          <p className="text-stone-600 italic mb-6">
            Practices like these are central in Thich Nhat Hanh's <em>Planting Seeds: Practicing Mindfulness with Children</em>.
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mt-10 mb-4">5. Reframe the Situation</h3>
          <p className="text-stone-700 leading-relaxed mb-4">
            Instead of thinking, "My child is being difficult," try reframing to "My child is having a hard time." This small shift encourages empathy and reminds you that your role is to guide, not fight.
          </p>
          <p className="text-stone-600 italic mb-6">
            Dr. Laura Markham's <em>Peaceful Parent, Happy Kids</em> highlights reframing as the key to moving from conflict toward connection.
          </p>

          <h3 className="text-xl font-semibold text-stone-800 mt-10 mb-4">6. Practice Daily Self-Care</h3>
          <p className="text-stone-700 leading-relaxed mb-4">
            You can't pour from an empty cup. Make time for small moments of rest, whether it's a walk, journaling, or enjoying a quiet cup of tea. A calmer parent creates a calmer home.
          </p>
          <p className="text-stone-600 italic mb-6">
            Reminders from Kristen Neff's <em>Self-Compassion</em> show that nurturing yourself is essential to being emotionally available for others.
          </p>

          <h2 className="text-2xl font-bold text-stone-800 mt-12 mb-6">The Long-Term Benefits</h2>
          <p className="text-stone-700 leading-relaxed mb-6">
            Mindful parenting is not about perfection. It is about showing up, moment by moment, with kindness and awareness. Over time, these small practices can:
          </p>
          <ul className="list-disc pl-6 mb-8 text-stone-700 space-y-2">
            <li>Strengthen your relationship with your child</li>
            <li>Teach emotional regulation by example</li>
            <li>Reduce stress in the household</li>
            <li>Foster resilience in both parent and child</li>
          </ul>
          <p className="text-stone-700 leading-relaxed mb-8">
            There will always be challenging moments, but they don't have to define your parenting journey. By pausing, breathing, and choosing presence over reactivity, you can create a more peaceful connection with your child and with yourself.
          </p>
        </div>

        {/* Recommended Reading Section */}
        <div className="mt-16 bg-emerald-50 rounded-xl p-8">
          <h2 className="text-2xl font-bold text-stone-800 mb-6 flex items-center">
            <BookOpen className="h-6 w-6 mr-3 text-emerald-600" />
            Recommended Reading for Parents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendedBooks.map((book, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-emerald-100">
                <h3 className="font-semibold text-stone-800 mb-2">{book.title}</h3>
                <p className="text-emerald-600 font-medium text-sm mb-3">{book.authors}</p>
                <p className="text-stone-600 text-sm leading-relaxed">{book.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-stone-200">
          <div className="flex flex-wrap gap-2">
            {['Mindful Parenting', 'Child Development', 'Emotional Regulation', 'Family Wellness', 'Stress Management', 'Parenting Tips'].map((tag) => (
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

export default ArticlePage
