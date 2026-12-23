import { useState } from 'react'
import Login from './Login'
import Showcase from './Showcase'

export default function App() {
  const [user, setUser] = useState<string | null>(null)

  return user === null ? (
    <Login onLogin={setUser} />
  ) : (
    <Showcase user={user} onLogout={() => setUser(null)} />
  )
}
