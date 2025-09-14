import React from 'react'
import { ArrowLeft, Clock, Share2, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'

interface IntermittentFastingArticleProps {
  onBack: () => void
}

const IntermittentFastingArticle: React.FC<IntermittentFastingArticleProps> = ({ onBack }) => {
  const [openFAQ, setOpenFAQ] = React.useState<number | null>(null)

  const faqs = [
    {
      question: "Is intermittent fasting safe for everyone?",
      answer: "While IF can be beneficial for many people, it's not suitable for everyone. Pregnant or breastfeeding women, people with eating disorders, diabetes, or other medical conditions should consult their healthcare provider before starting IF."
    },
    {
      question: "Will I lose muscle mass during intermittent fasting?",
      answer: "When done properly with adequate protein intake and resistance training, IF typically preserves muscle mass while promoting fat loss. The key is maintaining proper nutrition during eating windows."
    },
    {
      question: "Can I drink coffee during my fasting window?",
      answer: "Yes, black coffee is generally acceptable during fasting periods as it contains minimal calories. However, adding cream, sugar, or other caloric additives will break your fast."
    },
    {
      question: "How long does it take to see results from intermittent fasting?",
      answer: "Many people notice increased energy and mental clarity within the first week. Weight loss and metabolic improvements typically become apparent after 2-4 weeks of consistent practice."
    },
    {
      question: "What should I eat during my eating window?",
      answer: "Focus on whole, nutrient-dense foods including lean proteins, healthy fats, complex carbohydrates, and plenty of vegetables. Avoid processed foods and excessive sugar to maximize the benefits of IF."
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
                9 min read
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
            alt="Intermittent fasting concept with healthy foods and clock"
            className="w-full h-80 object-cover rounded-xl shadow-sm"
          />
        </div>

        {/* Title and Subtitle */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            The Science Behind Intermittent Fasting: What You Need to Know
          </h1>
          <p className="text-xl text-stone-600 leading-relaxed">
            Discover the research-backed benefits of intermittent fasting and learn how to implement it safely for optimal health and weight management.
          </p>
        </header>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">What Is Intermittent Fasting?</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              Intermittent fasting (IF) isn't about what you eat—it's about when you eat. This eating pattern cycles between periods of eating and fasting, giving your body extended breaks from digestion. Unlike traditional diets that focus on calorie restriction, IF focuses on meal timing to optimize your body's natural metabolic processes.
            </p>
            <p className="text-stone-700 leading-relaxed">
              The most popular approaches include the 16:8 method (eating within an 8-hour window), the 5:2 diet (eating normally 5 days, restricting calories 2 days), and alternate-day fasting. Each method offers flexibility to fit different lifestyles and preferences.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">The Science: How IF Affects Your Body</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              When you fast, several important changes occur in your body at the cellular and molecular level:
            </p>
            
            <h3 className="text-xl font-semibold text-stone-800 mt-6 mb-3">Metabolic Switching</h3>
            <p className="text-stone-700 leading-relaxed mb-4">
              After 12-16 hours without food, your body shifts from burning glucose (sugar) to burning stored fat for energy. This metabolic switch, called ketosis, is when many of the benefits of fasting begin to occur.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mt-6 mb-3">Cellular Repair and Autophagy</h3>
            <p className="text-stone-700 leading-relaxed mb-4">
              During fasting periods, your cells initiate autophagy—a process where they remove damaged proteins and organelles. Think of it as your body's natural "spring cleaning" system, which may help protect against aging and disease.
            </p>

            <h3 className="text-xl font-semibold text-stone-800 mt-6 mb-3">Hormone Optimization</h3>
            <p className="text-stone-700 leading-relaxed">
              IF can improve insulin sensitivity, increase growth hormone production, and optimize other hormones involved in metabolism, fat burning, and cellular repair.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Research-Backed Benefits</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              Studies have shown that intermittent fasting may offer several health benefits:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-stone-700 mb-4">
              <li><strong>Weight Loss:</strong> IF can help reduce body weight and belly fat by increasing fat burning and slightly boosting metabolism</li>
              <li><strong>Improved Insulin Sensitivity:</strong> May help lower blood sugar levels and reduce the risk of type 2 diabetes</li>
              <li><strong>Heart Health:</strong> Studies suggest IF may improve blood pressure, cholesterol levels, and other heart disease risk factors</li>
              <li><strong>Brain Function:</strong> May enhance cognitive function and protect against neurodegenerative diseases</li>
              <li><strong>Longevity:</strong> Animal studies suggest IF may extend lifespan, though human research is still ongoing</li>
              <li><strong>Inflammation Reduction:</strong> May help reduce markers of inflammation in the body</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Getting Started: A Beginner's Approach</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              If you're new to intermittent fasting, start gradually:
            </p>
            
            <h3 className="text-xl font-semibold text-stone-800 mt-6 mb-3">Week 1-2: Ease Into It</h3>
            <ul className="list-disc pl-6 space-y-2 text-stone-700 mb-4">
              <li>Start with a 12-hour fast (7 PM to 7 AM)</li>
              <li>Stay hydrated with water, herbal tea, and black coffee</li>
              <li>Listen to your body and adjust as needed</li>
            </ul>

            <h3 className="text-xl font-semibold text-stone-800 mt-6 mb-3">Week 3-4: Extend Your Fast</h3>
            <ul className="list-disc pl-6 space-y-2 text-stone-700 mb-4">
              <li>Gradually extend to 14-16 hours of fasting</li>
              <li>Find an eating window that fits your lifestyle</li>
              <li>Focus on nutrient-dense foods during eating periods</li>
            </ul>

            <h3 className="text-xl font-semibold text-stone-800 mt-6 mb-3">Ongoing: Optimize and Maintain</h3>
            <ul className="list-disc pl-6 space-y-2 text-stone-700">
              <li>Experiment with different IF methods to find what works best</li>
              <li>Track your energy levels, sleep quality, and how you feel</li>
              <li>Be flexible—it's okay to adjust your schedule for social events or travel</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Common Mistakes to Avoid</h2>
            <ul className="list-disc pl-6 space-y-2 text-stone-700">
              <li><strong>Going too extreme too quickly:</strong> Start gradually to allow your body to adapt</li>
              <li><strong>Ignoring hunger cues:</strong> True hunger is different from habitual eating—learn to distinguish between them</li>
              <li><strong>Poor food choices:</strong> Don't use IF as an excuse to eat junk food during eating windows</li>
              <li><strong>Not staying hydrated:</strong> Drink plenty of water throughout your fasting period</li>
              <li><strong>Ignoring your body:</strong> If you feel unwell, dizzy, or extremely fatigued, consider adjusting your approach</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">Who Should Avoid Intermittent Fasting?</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              While IF can be beneficial for many people, it's not appropriate for everyone:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-stone-700">
              <li>Pregnant or breastfeeding women</li>
              <li>People with a history of eating disorders</li>
              <li>Individuals with diabetes or blood sugar issues (without medical supervision)</li>
              <li>Those taking medications that require food</li>
              <li>Children and teenagers (still growing)</li>
              <li>People with certain medical conditions</li>
            </ul>
            <p className="text-stone-700 leading-relaxed mt-4">
              Always consult with a healthcare provider before starting any new eating pattern, especially if you have underlying health conditions.
            </p>
          </section>

          {/* Product Recommendation */}
          <div className="bg-emerald-50 rounded-xl p-6 mb-8">
            <h3 className="text-lg font-bold text-stone-800 mb-3 flex items-center">
              <span className="text-emerald-600 mr-2">💡</span>
              Support Your Fasting Journey
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-stone-800">Electrolyte Supplements</h4>
                  <p className="text-stone-600 text-sm">Maintain proper hydration and energy during fasting periods</p>
                </div>
                <a
                  href="#"
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center text-sm"
                >
                  Shop Now
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-stone-800">Fasting Tracker App</h4>
                  <p className="text-stone-600 text-sm">Monitor your fasting windows and track progress</p>
                </div>
                <a
                  href="#"
                  className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-emerald-700 transition-colors flex items-center text-sm"
                >
                  Download
                  <ExternalLink className="h-4 w-4 ml-2" />
                </a>
              </div>
            </div>
          </div>

          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-4">The Bottom Line</h2>
            <p className="text-stone-700 leading-relaxed mb-4">
              Intermittent fasting is a powerful tool that can support weight management, metabolic health, and overall wellbeing when implemented thoughtfully. The key is finding an approach that fits your lifestyle and listening to your body throughout the process.
            </p>
            <p className="text-stone-700 leading-relaxed">
              Remember, IF isn't a magic solution—it's one strategy among many for improving health. Focus on consistency rather than perfection, and don't hesitate to adjust your approach as you learn what works best for your body and lifestyle.
            </p>
          </section>

          {/* FAQ Section */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-stone-800 mb-6">Frequently Asked Questions</h2>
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
                      <p className="text-stone-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-8 pt-8 border-t border-stone-200">
          {['Intermittent Fasting', 'Weight Loss', 'Metabolism', 'Health', 'Nutrition', 'Wellness'].map((tag) => (
            <span key={tag} className="text-xs text-stone-500 bg-stone-100 px-3 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>
      </article>
    </div>
  )
}

export default IntermittentFastingArticle
