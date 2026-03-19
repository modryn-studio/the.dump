"use client"

import useSWR from "swr"
import { createClient } from "@/lib/supabase/client"
import { formatDistanceToNow } from "date-fns"
import { Trash2 } from "lucide-react"

interface Idea {
  id: string
  content: string
  created_at: string
}

export function IdeasList() {
  const supabase = createClient()

  const fetcher = async () => {
    const { data, error } = await supabase
      .from("ideas")
      .select("*")
      .order("created_at", { ascending: false })
    
    if (error) throw error
    return data as Idea[]
  }

  const { data: ideas, error, isLoading, mutate } = useSWR("ideas", fetcher)

  const handleDelete = async (id: string) => {
    await supabase.from("ideas").delete().eq("id", id)
    mutate()
  }

  if (isLoading) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        loading...
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12 text-destructive">
        failed to load ideas
      </div>
    )
  }

  if (!ideas || ideas.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        no ideas yet. start dumping.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {ideas.map((idea) => (
        <div
          key={idea.id}
          className="group py-4 border-b border-border/50 last:border-0"
        >
          <p className="text-foreground whitespace-pre-wrap leading-relaxed">
            {idea.content}
          </p>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(idea.created_at), { addSuffix: true })}
            </span>
            <button
              onClick={() => handleDelete(idea.id)}
              className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-destructive rounded transition-all"
              aria-label="Delete idea"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
