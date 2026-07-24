"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Mail, MapPin } from "lucide-react"
import Image from "next/image"

export function HeroSection() {
  return (
    <section id="hero" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                U.S. Air Force • BESPIN Software Factory
              </Badge>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance">
                Cybersecurity Expert &<span className="text-accent"> Air Force</span> Software Developer
              </h1>
              <p className="text-xl text-muted-foreground text-pretty leading-relaxed">
                Specialized in DevSecOps, penetration testing, and cloud engineering with 4+ years of military service
                and extensive cybersecurity certifications.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="https://github.com/dannysecdev" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-4 w-4" />
                  View Projects
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a
                  href="https://www.linkedin.com/in/daniel-neustadter-b00363225/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-2 h-4 w-4" />
                  LinkedIn Profile
                </a>
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Montgomery, AL
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                danny@vazkeft.net
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Card className="p-8 bg-card/50 backdrop-blur-sm">
              <div className="space-y-6">
                <div className="relative w-48 h-48 mx-auto">
                  <Image
                    src="/images/daniel-profile.jpg"
                    alt="Daniel Neustadter in Air Force uniform"
                    fill
                    className="rounded-lg object-cover"
                    priority
                  />
                </div>
                <div className="text-center space-y-2">
                  <h3 className="font-semibold text-lg">Daniel Neustadter</h3>
                  <p className="text-muted-foreground">Lead Penetration Tester</p>
                  <p className="text-sm text-muted-foreground">BESPIN Software Factory</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
