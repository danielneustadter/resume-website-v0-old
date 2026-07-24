import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Calendar } from "lucide-react"

export function EducationSection() {
  const education = [
    {
      degree: "Master of Science in Cybersecurity",
      school: "Western Governors University",
      year: "2024",
      type: "Graduate Degree",
    },
    {
      degree: "Bachelor of Science in Cybersecurity",
      school: "Western Governors University",
      year: "2023",
      type: "Undergraduate Degree",
    },
  ]

  const training = [
    "U.S. Air Force Software Development Operations tech school (6 months)",
    "AFLCMC/BES-GBO Software Developer Bootcamp (April 2023-August 2023)",
    "AFIT SYS 342 - Cyber Risk Assessment of Weapon Systems: C2 Systems",
    "Invoke Public Sector AI Bootcamp - 2 weeks",
  ]

  const platforms = [
    { name: "TryHackMe", profile: "vazkeft", rooms: "113 rooms completed" },
    { name: "HackTheBox", profile: "vazkeft #1640837", rooms: "Active participant" },
    { name: "Codecademy", profile: "vazkeft", rooms: "Programming courses" },
  ]

  return (
    <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Education & <span className="text-accent">Training</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Formal education and continuous learning through military training and cybersecurity platforms.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Formal Education */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-accent" />
              Formal Education
            </h3>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <Card key={index} className="group hover:shadow-md transition-all duration-300">
                  <CardHeader className="pb-3">
                    <div className="space-y-2">
                      <Badge variant="outline" className="w-fit text-xs">
                        {edu.type}
                      </Badge>
                      <CardTitle className="text-lg leading-tight">{edu.degree}</CardTitle>
                      <p className="text-muted-foreground font-medium">{edu.school}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{edu.year}</span>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Military & Professional Training */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Military & Professional Training</h3>
            <Card className="h-fit">
              <CardContent className="pt-6">
                <ul className="space-y-3">
                  {training.map((item, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Learning Platforms */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold">Continuous Learning</h3>
            <div className="space-y-4">
              {platforms.map((platform, index) => (
                <Card key={index} className="group hover:shadow-md transition-all duration-300">
                  <CardContent className="pt-4">
                    <div className="space-y-2">
                      <h4 className="font-medium">{platform.name}</h4>
                      <p className="text-sm text-muted-foreground">Profile: {platform.profile}</p>
                      <p className="text-xs text-muted-foreground">{platform.rooms}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
