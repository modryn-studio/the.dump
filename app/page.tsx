import { IdeaInput } from "@/components/idea-input"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md">
        <IdeaInput />
      </div>
      
      <div className="fixed bottom-6 right-6 flex items-center gap-4">
        <ThemeToggle />
        <Link 
          href="/ideas" 
          className="text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors"
        >
          view all
        </Link>
      </div>
    </main>
  )
}
