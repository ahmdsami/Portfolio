import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import About from './components/About'
import Project from './components/Project'
import Contact from './components/Contact'
export default function App() {
  return (
    <main className='mainPage'>
      <Header />
      <Home />
      <About />
      <Project />
      <Contact />
    </main>
  )
}

