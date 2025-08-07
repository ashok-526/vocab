// src/app/layout.tsx
import './globals.css'
import NavBar from '../components/NavBar'

export const metadata = {
  title: 'Vocabulary Practice',
  description: 'Practice English words and take quizzes',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  )
}