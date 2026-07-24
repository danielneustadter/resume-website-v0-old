import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Cloud, Code, Terminal, Search, Zap } from "lucide-react"

export function SkillsSection() {
  const skillCategories = [
    {
      title: "DevSecOps",
      icon: <Zap className="h-6 w-6" />,
      skills: ["GitLab", "GitHub", "CI/CD Pipelines", "Security Automation"],
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      title: "Penetration Testing",
      icon: <Shield className="h-6 w-6" />,
      skills: ["Burp Suite Professional", "Web Application Security", "Vulnerability Assessment"],
      color: "bg-red-500/10 text-red-600",
    },
    {
      title: "Cloud Engineering",
      icon: <Cloud className="h-6 w-6" />,
      skills: ["AWS", "Terraform", "Infrastructure as Code", "Continuous Monitoring"],
      color: "bg-green-500/10 text-green-600",
    },
    {
      title: "Incident Response",
      icon: <Search className="h-6 w-6" />,
      skills: ["SIEM", "CrowdStrike", "Threat Hunting", "Forensic Analysis"],
      color: "bg-orange-500/10 text-orange-600",
    },
    {
      title: "System Administration",
      icon: <Terminal className="h-6 w-6" />,
      skills: ["Linux", "Docker", "System Hardening", "Network Security"],
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      title: "Software Development",
      icon: <Code className="h-6 w-6" />,
      skills: ["Python", "Web Development", "API Security", "Secure Coding"],
      color: "bg-indigo-500/10 text-indigo-600",
    },
  ]

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Core <span className="text-accent">Technical Skills</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive expertise across cybersecurity, cloud infrastructure, and software development domains.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${category.color}`}>{category.icon}</div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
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
