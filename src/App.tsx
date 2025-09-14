import React, { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import ArticlesPage from './pages/ArticlesPage'
import GuidesPage from './pages/GuidesPage'
import ShopPage from './pages/ShopPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import MoringaArticle from './pages/MoringaArticle'
import HydrationArticle from './pages/HydrationArticle'
import MindfulParentingArticle from './pages/MindfulParentingArticle'
import NaturalSleepArticle from './pages/NaturalSleepArticle'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [currentArticle, setCurrentArticle] = useState<string | null>(null)

  const handleArticleClick = (articleId: string) => {
    if (articleId === 'moringa-superfood') {
      setCurrentArticle('moringa-superfood')
      setCurrentPage('article')
    } else if (articleId === 'optimal-hydration') {
      setCurrentArticle('optimal-hydration')
      setCurrentPage('article')
    } else if (articleId === 'mindful-parenting-techniques') {
      setCurrentArticle('mindful-parenting-techniques')
      setCurrentPage('article')
    } else if (articleId === 'natural-sleep-solutions') {
      setCurrentArticle('natural-sleep-solutions')
      setCurrentPage('article')
    }
    // Add other article handlers here as needed
  }

  const handleBackFromArticle = () => {
    setCurrentArticle(null)
    setCurrentPage('articles')
  }

  const handleNavigateToArticles = () => {
    setCurrentPage('articles')
  }

  const renderPage = () => {
    if (currentPage === 'article' && currentArticle === 'moringa-superfood') {
      return <MoringaArticle onBack={handleBackFromArticle} />
    }
    
    if (currentPage === 'article' && currentArticle === 'optimal-hydration') {
      return <HydrationArticle onBack={handleBackFromArticle} />
    }

    if (currentPage === 'article' && currentArticle === 'mindful-parenting-techniques') {
      return <MindfulParentingArticle onBack={handleBackFromArticle} />
    }

    if (currentPage === 'article' && currentArticle === 'natural-sleep-solutions') {
      return <NaturalSleepArticle onBack={handleBackFromArticle} />
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onArticleClick={handleArticleClick} onNavigateToArticles={handleNavigateToArticles} />
      case 'articles':
        return <ArticlesPage onBack={() => setCurrentPage('home')} onArticleClick={handleArticleClick} />
      case 'guides':
        return <GuidesPage />
      case 'shop':
        return <ShopPage />
      case 'about':
        return <AboutPage />
      case 'contact':
        return <ContactPage />
      default:
        return <HomePage onArticleClick={handleArticleClick} onNavigateToArticles={handleNavigateToArticles} />
    }
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  )
}

export default App
