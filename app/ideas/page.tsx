import { IdeasList } from "@/components/ideas-list"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function IdeasPage() {
  return (
    <main className="min-h-screen py-12 px-6">
      <div className="max-w-md mx-auto">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          back
        </Link>
        
        <IdeasList />
      </div>
      
      <div className="fixed bottom-6 right-6">
        <ThemeToggle />
      </div>
    </main>
  )
}
