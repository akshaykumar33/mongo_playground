"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { QueryDemo } from "@/components/query-demo"
import { Database, Trophy, Zap, Github, Menu } from "lucide-react"
import Link from "next/link"
import { ModeToggle } from "@/components/mode-toggle"
import { ThemeCustomizer } from "@/components/theme-customizer"
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { useMediaQuery } from "@/hooks/use-media-query"

const features = [
  { icon: Database, title: "Runs in your browser", desc: "Find, aggregate and count over sample users, products and orders. Nothing to install.", look: "bg-[#00684a] text-[#f4fffa] md:col-span-4" },
  { icon: Zap, title: "Checked straight away", desc: "Your result is compared with the expected answer.", look: "bg-[#c5eed9] text-[#06342a] md:col-span-2" },
  { icon: Trophy, title: "Points and streaks", desc: "Earn points, keep a daily streak and open new levels as you improve.", look: "bg-card text-card-foreground border border-border md:col-span-6 md:min-h-[190px]" },
]

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const isDesktop = useMediaQuery("(min-width: 768px)")

  useEffect(() => {
    if (isDesktop) {
      setIsMobileMenuOpen(false)
    }
  }, [isDesktop])

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground overflow-hidden selection:bg-primary/20 ">
      
      {/* Floating Main Container */}
      <div className="flex-1 flex flex-col  overflow-hidden relative">

      {/* Navigation */}
      <nav className="w-full z-50 mx-auto h-[72px] max-w-[1400px] px-4 sm:px-8 flex items-center justify-between">
        <div className="font-bold text-xl tracking-tight flex items-center gap-2">
            <Database className="w-6 h-6 text-primary" />
            <span>Mongo<span className="text-primary">Playground</span></span>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-2">
             <ThemeCustomizer />
             <ModeToggle />
             <Button variant="ghost" size="icon" asChild>
                <Link href="https://github.com/akshaykumar33/mongo_playground" target="_blank">
                    <Github className="w-5 h-5 text-primary" />
                </Link>
             </Button>
        </div>

        {/* Mobile Nav */}
        <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                        <Menu className="w-5 h-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[300px] sm:w-[400px] sm:max-w-none pt-16 px-6">
                    <SheetHeader className="mb-6 text-left">
                        <SheetTitle>Menu</SheetTitle>
                    </SheetHeader>
                    
                    <div className="flex flex-col gap-6">
                        {/* Appearance Section */}
                        <div className="space-y-3">
                            <h4 className="text-sm font-medium text-muted-foreground px-1">Appearance</h4>
                            <div className="grid gap-3">
                                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border/50">
                                    <span className="font-medium">Theme Color</span>
                                    <ThemeCustomizer />
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/30 border border-border/50">
                                    <span className="font-medium">Display Mode</span>
                                    <ModeToggle />
                                </div>
                            </div>
                        </div>

                        {/* Links Section */}
                        <div className="space-y-3">
                             <h4 className="text-sm font-medium text-muted-foreground px-1">Community</h4>
                             <Button variant="secondary" className="w-full justify-start h-12 px-4 rounded-xl text-base font-medium" asChild>
                                <Link href="https://github.com/akshaykumar33/mongo_playground" target="_blank">
                                    <Github className="w-5 h-5 mr-3 text-primary" />
                                    Star on GitHub
                                </Link>
                            </Button>
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </nav>

      <main className="flex-1">
        <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-8 sm:px-8 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[5fr_6fr] lg:gap-16">
          <div>
            <h1 className="text-5xl font-bold leading-[1.02] tracking-[-0.04em] text-balance sm:text-6xl xl:text-7xl">
              Learn MongoDB by running it
            </h1>
            <p className="mt-6 max-w-[40ch] text-lg leading-relaxed text-muted-foreground">
              Write real queries against sample data and see straight away whether your answer is right.
            </p>
            <Button size="lg" className="mt-8 h-14 rounded-full px-9 text-lg" asChild>
              <Link href="/levels">Start coding</Link>
            </Button>
          </div>
          <QueryDemo />
        </section>

        <section className="mx-auto max-w-[1400px] px-4 pb-24 pt-8 sm:px-8">
          <h2 className="max-w-[18ch] text-3xl font-bold tracking-[-0.03em] sm:text-5xl">From the first find to full pipelines</h2>
          <ul className="mt-10 grid gap-3.5 md:grid-cols-6">
            {features.map((feature) => (
              <li key={feature.title} className={`flex min-h-[230px] flex-col justify-end rounded-3xl p-7 ${feature.look}`}>
                <feature.icon className="mb-auto h-8 w-8" aria-hidden="true" />
                <h3 className="mt-10 text-2xl font-bold tracking-tight">{feature.title}</h3>
                <p className="mt-2 max-w-[44ch] leading-relaxed">{feature.desc}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

     <footer className="border-t border-border px-4 py-8 text-center text-sm text-muted-foreground">
          <p>© 2026 Mongo Playground</p>
       </footer>
       </div>
    </div>
  )
}
