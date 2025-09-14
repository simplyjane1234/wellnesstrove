import React from 'react'
import { ArrowLeft, Clock, Share2, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'

interface MoringaArticleProps {
  onBack: () => void
}

const MoringaArticle: React.FC<MoringaArticleProps> = ({ onBack }) => {
  const [openFAQ, setOpenFAQ] = React.useState<number | null>(null)

  const faqs = [
    {
      question: "What is moringa good for?",
      answer: "Moringa is rich in vitamins, minerals, amino acids, and antioxidants. It may support energy, immunity, skin health, joint comfort, and overall wellbeing."
    },
    {
      question: "Can I take moringa capsules every day?",
      answer: "Yes, moringa is safe for daily use when taken in recommended amounts. It has been eaten as a vegetable for centuries in countries like the Philippines and India."
    },
    {
      question: "What are the benefits of moringa capsules?",
      answer: "Moringa capsules provide steady energy, improved focus, immune support, healthier skin, reduced inflammation, and better sleep—all in one convenient supplement."
    },
    {
      question: "Is moringa safe to take with other supplements?",
      answer: "In most cases, yes. However, since moringa already contains many vitamins and minerals, you may not need extra multivitamins. Always check with your doctor if you're on medication."
    },
    {
      question: "Which moringa supplement is best?",
      answer: "Look for a product that uses pure, sustainably harvested moringa leaves with no additives."
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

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
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Nutrition
              </span>
              <div className="flex items-center text-stone-500 text-sm">
                <Clock className="h-4 w-4 mr-1" />
                7 min read
              </div>
              <div className="text-stone-500 text-sm">
                September 14, 2025
              </div>
            </div>
            <button className="text-stone-400 hover:text-emerald-600 transition-colors">
              <Share2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Image */}
        <div className="mb-8">
          <img
            src="https://cdn.chatandbuild.com/users/685935534df93f5ca2b64cde/morgina-picture-1757827726256-150978534-1757827726256-539453466.png"
            alt="Fresh moringa leaves and powder in minimalist flat-lay composition"
            className="w-full h-80 object-cover rounded-xl shadow-sm bg-white"
          />
        </div>

        {/* Title and Subtitle */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Moringa: The Everyday Superfood You Should Know About
          </h1>
          <p className="text-xl text-stone-600 leading-relaxed">
            Discover the powerful benefits of moringa, a nutrient-rich superfood packed with vitamins, antioxidants & minerals.
          </p>
        </header>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">What Is Moringa?</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              Moringa (Moringa oleifera), also called the "Miracle Tree," is a leafy green plant that's long been part of traditional diets in Asia and Africa. I first discovered it in the Philippines, where it grows abundantly—even by the roadside. Families use moringa in everyday dishes: hearty moringa soups, or omelettes tucked into school lunch boxes. For them, it's just another vegetable. For the rest of us, it's a superfood hiding in plain sight.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Why Is Moringa a Superfood?</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              Moringa leaves are packed with nutrition:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-stone-700 mb-4">
              <li>27 vitamins (A, C, E, and B-complex)</li>
              <li>9 essential amino acids (protein building blocks your body can't make on its own)</li>
              <li>46 antioxidants that help fight cell damage</li>
              <li>Minerals like magnesium, iron, and calcium</li>
            </ul>
            <p className="text-stone-700 leading-relaxed">
              Because of this nutrient density, moringa has been used in some parts of the world to combat malnutrition.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Health Benefits of Moringa</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              Research and traditional use suggest that moringa may help with:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-stone-700">
              <li>All-day energy without the crash of caffeine</li>
              <li>Better mood and focus, supporting brain health</li>
              <li>Stronger immunity thanks to antioxidants and vitamins</li>
              <li>Healthier skin, with improved hydration and glow</li>
              <li>Joint comfort and reduced inflammation</li>
              <li>Improved sleep quality by balancing nutrients and easing stress</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">How to Take Moringa</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              You can eat moringa leaves fresh, cook them in soups, or dry them into powders. But for convenience, many people choose moringa capsules that deliver consistent amounts of nutrients every day.
            </p>
            <p className="text-stone-700 leading-relaxed">
              If you only take one supplement, moringa covers a lot of bases: energy, immunity, focus, skin, and joint support—all in one.
            </p>
          </section>

          {/* Product Recommendation */}
          <div className="bg-emerald-50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-bold text-stone-800 mb-3 flex items-center">
              <span className="text-emerald-600 mr-2">👉</span>
              Recommended Product
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-stone-800">Pure Moringa Capsules from Mdrn Remedy</h4>
                <p className="text-stone-600 text-sm">High-quality, pure moringa supplement for daily nutrition</p>
              </div>
              <a
                href="https://mdrnremedy.com/#aff=simplyjane&cam=CAMPAIGNKEY"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center"
              >
                Try Now
                <ExternalLink className="h-4 w-4 ml-2" />
              </a>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Is Moringa Safe?</h2>
            <p className="text-stone-700 leading-relaxed">
              Moringa is generally considered safe when taken in normal food or supplement amounts. It has been eaten for generations in countries like the Philippines, India, and Africa. However, if you are pregnant, breastfeeding, or taking medication for blood sugar or blood pressure, it's best to check with your doctor before starting any new supplement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Final Thoughts</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              What I love about moringa is how something so simple—a roadside tree in the Philippines—has become globally recognised as one of the most nutrient-dense plants on Earth. It shows that powerful nutrition doesn't always come from exotic powders or complicated regimens. Sometimes, the best things are humble, green, and already known to our grandparents.
            </p>
            <p className="text-stone-700 leading-relaxed">
              If you want a simple, natural way to boost your energy, immunity, and wellbeing, moringa is a great place to start.
            </p>
          </section>

          {/* Final CTA */}
          <div className="bg-stone-100 rounded-xl p-6 text-center mb-12">
            <p className="text-stone-700 mb-4 flex items-center justify-center">
              <span className="text-emerald-600 mr-2">👉</span>
              <strong>Click here to try Pure Moringa today</strong>
            </p>
            <a
              href="https://mdrnremedy.com/#aff=simplyjane&cam=CAMPAIGNKEY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
            >
              Get Pure Moringa Capsules
              <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </div>

          {/* FAQ Section */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-6">Frequently Asked Questions About Moringa</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white rounded-lg border border-stone-200 overflow-hidden">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-stone-50 transition-colors"
                  >
                    <h3 className="font-semibold text-stone-800 pr-4">{faq.question}</h3>
                    {openFAQ === index ? (
                      <ChevronUp className="h-5 w-5 text-emerald-600 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-stone-400 flex-shrink-0" />
                    )}
                  </button>
                  {openFAQ === index && (
                    <div className="px-6 pb-4">
                      <p className="text-stone-700 leading-relaxed">
                        {faq.answer}
                        {index === 4 && (
                          <>
                            <br /><br />
                            One recommended option is{' '}
                            <a
                              href="https://mdrnremedy.com/#aff=simplyjane&cam=CAMPAIGNKEY"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-emerald-600 hover:text-emerald-700 font-semibold underline"
                            >
                              Pure Moringa Capsules from Mdrn Remedy
                            </a>
                            .
                          </>
                        )}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-stone-200">
          {['Moringa', 'Superfood', 'Nutrition', 'Natural Supplements', 'Energy', 'Immunity'].map((tag) => (
            <span key={tag} className="text-xs text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  )
}

export default MoringaArticle
