import { Navigate, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { GameLevels } from './pages/GameLevels'
import { LevelSelect } from './pages/LevelSelect'
import { Play } from './pages/Play'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:gameId" element={<GameLevels />} />
      <Route path="/:gameId/:difficulty" element={<LevelSelect />} />
      <Route path="/:gameId/:difficulty/:level" element={<Play />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
