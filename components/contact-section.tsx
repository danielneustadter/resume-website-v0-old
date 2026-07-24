"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, MapPin, Github, Linkedin, ExternalLink } from "lucide-react"

export function ContactSection() {
  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "danny@vazkeft.net",
      href: "mailto:danny@vazkeft.net",
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Location",
      value: "Montgomery, AL",
      href: null,
    },
  ]

  const socialLinks = [
    {
      icon: <Linkedin className="h-5 w-5" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/daniel-neustadter-b00363225/",
      username: "daniel-neustadter",
    },
    {
      icon: <Github className="h-5 w-5" />,
      label: "GitHub",
      href: "https://github.com/dannysecdev",
      username: "dannysecdev",
    },
  ]

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Let's <span className="text-accent">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Ready to discuss cybersecurity projects, collaboration opportunities, or just connect professionally.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto border-2">
          <CardContent className="pt-8 pb-8 space-y-8">
            {/* Contact Details */}
            <div className="space-y-4">
              {contactInfo.map((contact, index) => (
                <div key={index} className="flex items-center gap-4 justify-center">
                  <div className="p-2 rounded-lg bg-accent/10 text-accent">{contact.icon}</div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-muted-foreground">{contact.label}</p>
                    {contact.href ? (
                      <a href={contact.href} className="font-medium hover:text-accent transition-colors">
                        {contact.value}
                      </a>
                    ) : (
                      <p className="font-medium">{contact.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h4 className="font-semibold text-center">Professional Profiles</h4>
              <div className="flex flex-wrap gap-3 justify-center">
                {socialLinks.map((social, index) => (
                  <a key={index} href={social.href} target="_blank" rel="noopener noreferrer" className="group">
                    <Badge
                      variant="outline"
                      className="flex items-center gap-2 px-3 py-2 hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      {social.icon}
                      <span>{social.label}</span>
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Badge>
                  </a>
                ))}
              </div>
            </div>

            {/* Current Status */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 justify-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="font-medium">Currently Available</span>
                  </div>
                  <p className="text-sm text-muted-foreground text-center">
                    Open to freelance projects, consulting opportunities, and professional networking.
                  </p>
                </div>
              </CardContent>
            </Card>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
