import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import StateLesson from './lessons/StateLesson'
import HomePage from './pages/HomePage'
import ConditionalLesson from './lessons/ConditionalLesson'
import EffectsLesson from './lessons/EffectsLesson'
import FormsLesson from './lessons/FormsLesson'
import ListsLesson from './lessons/ListsLesson'
import PropsLesson from './lessons/PropsLesson'

type Lesson = 'home' | 'state' | 'props' | 'effects' | 'conditional' | 'lists' | 'forms';

function App() {
  const [currentLesson, setCurrentLesson] = useState<Lesson>('home')

  const renderLesson = () => {
    switch (currentLesson) {
      case 'state':
        return <StateLesson />
      case 'props':
        return <PropsLesson />
      case 'effects':
        return <EffectsLesson />
      case 'conditional':
        return <ConditionalLesson />
      case 'lists':
        return <ListsLesson />
      case 'forms':
        return <FormsLesson />
      default:
        return <HomePage />
    }
  }

  return (
    <div className="app-container">
      <Navbar currentLesson={currentLesson} setCurrentLesson={setCurrentLesson} />
      <main className="lesson-content">
        {renderLesson()}
      </main>
    </div>
  )
}

export default App
