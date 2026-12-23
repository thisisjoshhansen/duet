import { useState } from 'react'
import Login from './Login'
import Showcase from './Showcase'
import ThemePicker from './ThemePicker'
import { useTheme } from './theme'

export default function App() {
  const [user, setUser] = useState<string | null>(null)
  const { settings, update, isDark } = useTheme()

  return (
    <>
      {user === null ? (
        <Login onLogin={setUser} isDark={isDark} isFelt={settings.theme === 'felt'} />
      ) : (
        <Showcase user={user} onLogout={() => setUser(null)} />
      )}
      <ThemePicker settings={settings} update={update} />
    </>
  )
}
