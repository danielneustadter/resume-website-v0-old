import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Award, Clock, CheckCircle } from "lucide-react"

export function CertificationsSection() {
  const completedCerts = [
    { name: "Associate CISSP/CCSP", category: "Security Management" },
    { name: "ISC2 SSCP", category: "Security Management" },
    { name: "ITIL 4 Foundation", category: "IT Service Management" },
    { name: "AWS CCP", category: "Cloud Computing" },
    { name: "HashiCorp Certified: Terraform Associate", category: "Infrastructure" },
    { name: "CompTIA SecurityX", category: "Security" },
    { name: "CompTIA PenTest+", category: "Penetration Testing" },
    { name: "CompTIA CySA+", category: "Cybersecurity Analysis" },
    { name: "CompTIA Security+", category: "Security" },
    { name: "CompTIA Network+", category: "Networking" },
    { name: "CompTIA A+", category: "Hardware/Software" },
    { name: "CompTIA Linux+", category: "Operating Systems" },
    { name: "CompTIA Project+", category: "Project Management" },
    { name: "LPI Linux Essential", category: "Operating Systems" },
  ]

  const inProgressCerts = [
    { name: "CrowdStrike Certification", category: "Incident Response" },
    { name: "CEH (Certified Ethical Hacker)", category: "Ethical Hacking" },
    { name: "OSCP (Offensive Security)", category: "Penetration Testing" },
    { name: "BSCP (Burp Suite Certified)", category: "Web Security" },
    { name: "CPTS (HackTheBox)", category: "Penetration Testing" },
  ]

  const categories = [
    { name: "Security Management", color: "bg-red-500/10 text-red-600" },
    { name: "Penetration Testing", color: "bg-orange-500/10 text-orange-600" },
    { name: "Cloud Computing", color: "bg-blue-500/10 text-blue-600" },
    { name: "Infrastructure", color: "bg-green-500/10 text-green-600" },
    { name: "Operating Systems", color: "bg-purple-500/10 text-purple-600" },
    { name: "Security", color: "bg-indigo-500/10 text-indigo-600" },
  ]

  const getCategoryColor = (category: string) => {
    const found = categories.find((cat) => cat.name === category)
    return found ? found.color : "bg-gray-500/10 text-gray-600"
  }

  return (
    <section id="certifications" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Professional <span className="text-accent">Certifications</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive cybersecurity and technology certifications demonstrating expertise across multiple domains.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Completed Certifications */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-semibold">Completed Certifications</h3>
              <Badge variant="secondary" className="ml-auto">
                {completedCerts.length} Earned
              </Badge>
            </div>

            <div className="grid gap-3">
              {completedCerts.map((cert, index) => (
                <Card key={index} className="group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">{cert.name}</h4>
                        <Badge variant="outline" className={`text-xs ${getCategoryColor(cert.category)}`}>
                          {cert.category}
                        </Badge>
                      </div>
                      <Award className="h-5 w-5 text-green-600 flex-shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* In Progress Certifications */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-500/10">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="text-2xl font-semibold">In Progress</h3>
              <Badge variant="secondary" className="ml-auto">
                {inProgressCerts.length} Pursuing
              </Badge>
            </div>

            <div className="grid gap-3">
              {inProgressCerts.map((cert, index) => (
                <Card
                  key={index}
                  className="group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 border-dashed"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-medium text-sm">{cert.name}</h4>
                        <Badge variant="outline" className={`text-xs ${getCategoryColor(cert.category)}`}>
                          {cert.category}
                        </Badge>
                      </div>
                      <Clock className="h-5 w-5 text-orange-600 flex-shrink-0" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Volunteer Work */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle className="text-lg">Volunteer Work</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Open Source Software Contributor</h4>
                  <p className="text-sm text-muted-foreground">08/2025-Present • Remote</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Maintaining multiple open source projects on GitHub</li>
                    <li>• Leading online cybersecurity community education</li>
                    <li>• Vazkeft LLC OSS sponsor and contributor</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Boy Scouts of America Instructor</h4>
                  <p className="text-sm text-muted-foreground">10+ Years • Southeastern United States</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Summer Camp instructor at Wallwood scout camp</li>
                    <li>• Camp Sunshine instructor on Maxwell AFB</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
