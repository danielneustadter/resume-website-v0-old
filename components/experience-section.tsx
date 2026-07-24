import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building } from "lucide-react"

export function ExperienceSection() {
  const experiences = [
    {
      title: "Lead Penetration Tester",
      company: "United States Air Force, BESPIN Software Factory",
      location: "Montgomery, AL",
      duration: "4 year contract - 08/2022-08/2026",
      type: "Full-time",
      responsibilities: [
        "Lead Penetration Tester at BESPIN Software Factory",
        "Security Engineer for critical defense systems",
        "Web & Mobile Developer for military applications",
        "AWS Continuous Monitoring and compliance oversight",
      ],
      skills: ["Penetration Testing", "Security Engineering", "AWS", "DevSecOps"],
    },
    {
      title: "Freelance Developer & Security Researcher",
      company: "Vazkeft LLC",
      location: "Remote",
      duration: "2+ years - 09/2023-Present",
      type: "Self-employed",
      responsibilities: [
        "Freelance software development and CI/CD implementation",
        "Bug bounty hunter and security researcher",
        "YouTube content creation with Adobe Premier Pro",
        "Open source software contributor and maintainer",
      ],
      skills: ["Bug Bounty", "CI/CD", "Content Creation", "Open Source"],
    },
  ]

  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Professional <span className="text-accent">Experience</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Military service and entrepreneurial experience in cybersecurity and software development.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="space-y-2">
                    <CardTitle className="text-xl">{exp.title}</CardTitle>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Building className="h-4 w-4" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2">
                    <Badge variant="outline" className="w-fit">
                      {exp.type}
                    </Badge>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {exp.responsibilities.map((responsibility, respIndex) => (
                    <li key={respIndex} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2">
                  {exp.skills.map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
