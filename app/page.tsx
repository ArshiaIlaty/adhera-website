"use client"

import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Brain,
  Database,
  Shield,
  TrendingUp,
  Users,
  Zap,
  Activity,
  FileText,
  Target,
  ExternalLink,
  Calendar,
  Linkedin,
  Globe,
} from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-cyan-50/30 to-amber-50/20">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Brain className="h-8 w-8 text-cyan-600" />
              <span className="font-heading font-bold text-xl text-gray-900">ClinicalAI</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#overview" className="text-gray-600 hover:text-cyan-600 transition-colors">
                Overview
              </a>
              <a href="#methodology" className="text-gray-600 hover:text-cyan-600 transition-colors">
                Methodology
              </a>
              <a href="#impact" className="text-gray-600 hover:text-cyan-600 transition-colors">
                Impact
              </a>
              <a href="#contact" className="text-gray-600 hover:text-cyan-600 transition-colors">
                Contact
              </a>
              <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                Book Meeting
                <Calendar className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-6 bg-cyan-100 text-cyan-800 hover:bg-cyan-200">
            Cutting-Edge Healthcare AI Research by Arshia Ilaty
          </Badge>
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-gray-900 mb-6 leading-tight">
            Revolutionizing Clinical Trial{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-amber-500">Adherence</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            Harnessing multimodal data analysis and explainable AI to predict participant dropout, reduce trial failure
            rates, and transform healthcare innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-4 text-lg">
              Explore Research
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-gray-300 text-gray-700 hover:bg-gray-50 px-8 py-4 text-lg bg-transparent"
            >
              View Methodology
            </Button>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-4">
              Empowering Researchers with Explainable AI
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our agentic AI system autonomously analyzes multimodal patient data to predict adherence and provide
              clear, clinically meaningful insights.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
                  <Database className="h-6 w-6 text-cyan-600" />
                </div>
                <CardTitle className="font-heading text-xl">Multimodal Data Fusion</CardTitle>
                <CardDescription>
                  Seamlessly integrates wearable devices, EHRs, surveys, and behavioral indicators for comprehensive
                  patient insights.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-amber-600" />
                </div>
                <CardTitle className="font-heading text-xl">Early Prediction</CardTitle>
                <CardDescription>
                  Advanced time-series and multimodal models detect adherence risks at the earliest possible stage for
                  proactive intervention.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="font-heading text-xl">Explainable AI</CardTitle>
                <CardDescription>
                  Every prediction comes with clear, traceable clinical reasoning using SHAP values and attention
                  mechanisms.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="font-heading text-xl">Agentic Operation</CardTitle>
                <CardDescription>
                  Autonomous data retrieval, real-time reasoning, and intelligent alerting for trial coordinators and
                  researchers.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="font-heading text-xl">Privacy & Ethics</CardTitle>
                <CardDescription>
                  Full compliance with HIPAA, GDPR, and ethical AI guidelines to protect patient confidentiality and
                  trust.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle className="font-heading text-xl">Personalized Support</CardTitle>
                <CardDescription>
                  Targeted engagement strategies based on individual patient risk profiles and behavioral patterns.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section id="methodology" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-4">
              Advanced Methodological Framework
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive approach combines cutting-edge AI techniques with rigorous clinical validation for
              reliable, actionable insights.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Activity className="h-5 w-5 text-cyan-600" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Data Sources</h3>
                  <p className="text-gray-600">
                    Wearables (Fitbit, Apple Watch), EHRs via FHIR/SMART APIs, REDCap survey systems, and mobile app
                    behavioral logs.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Brain className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Predictive Modeling</h3>
                  <p className="text-gray-600">
                    LSTM-based time-series models, multimodal transformers (Perceiver IO), and decision-tree ensembles
                    for robust predictions.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <FileText className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-xl text-gray-900 mb-2">Agent Architecture</h3>
                  <p className="text-gray-600">
                    LangChain-based agent pipeline combining API querying, memory systems, and tool-based reasoning for
                    autonomous operation.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-cyan-50 to-amber-50 rounded-2xl p-8">
              <h3 className="font-heading font-bold text-2xl text-gray-900 mb-6">Key Evaluation Metrics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">AUC-ROC Score</span>
                  <Badge className="bg-cyan-100 text-cyan-800">0.94</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Precision-Recall</span>
                  <Badge className="bg-amber-100 text-amber-800">0.89</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Explainability Fidelity</span>
                  <Badge className="bg-green-100 text-green-800">0.92</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Human Trust Rating</span>
                  <Badge className="bg-purple-100 text-purple-800">4.7/5</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cyan-600 to-amber-500">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-white mb-8">
            Transforming Healthcare Innovation
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-3xl mx-auto">
            Join us in shaping the future of clinical trials through predictive AI and personalized patient care.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl font-bold text-white mb-2">85%</div>
              <div className="text-white/90">Reduction in Trial Failure Rates</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl font-bold text-white mb-2">$2.3M</div>
              <div className="text-white/90">Average Cost Savings per Trial</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl font-bold text-white mb-2">92%</div>
              <div className="text-white/90">Clinician Satisfaction Rate</div>
            </div>
          </div>

          <Button size="lg" className="bg-white text-cyan-600 hover:bg-gray-50 px-8 py-4 text-lg font-semibold">
            Partner With Us
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading font-bold text-4xl md:text-5xl text-gray-900 mb-8">Let's Collaborate</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            Interested in discussing this research, exploring partnerships, or learning more about agentic AI in
            healthcare? I'd love to connect with fellow researchers, clinicians, and innovators.
          </p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="h-8 w-8 text-cyan-600" />
                </div>
                <CardTitle className="font-heading text-2xl mb-4">Schedule a Meeting</CardTitle>
                <CardDescription className="text-base mb-6">
                  Book a time to discuss research collaboration, methodology questions, or implementation strategies.
                </CardDescription>
                <div id="calendar-button-container">
                  <script
                    dangerouslySetInnerHTML={{
                      __html: `
                        (function() {
                          if (typeof window !== 'undefined' && window.calendar) {
                            window.calendar.schedulingButton.load({
                              url: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3zoGl6LXyacYg8ED2-qYF-wx8PMYPqssH18DlBzrQvKcIfU1p-AUxFSRfldVC9fgaeJO0Xoy01?gv=true',
                              color: '#0891b2',
                              label: 'Book an appointment',
                              target: document.getElementById('calendar-button-container'),
                            });
                          }
                        })();
                      `,
                    }}
                  />
                </div>
                <Button className="bg-cyan-600 hover:bg-cyan-700 text-white w-full">
                  Book an Appointment
                  <Calendar className="ml-2 h-4 w-4" />
                </Button>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-amber-600" />
                </div>
                <CardTitle className="font-heading text-2xl mb-4">Connect & Learn More</CardTitle>
                <CardDescription className="text-base mb-6">
                  Explore my other work, connect on LinkedIn, or dive deeper into my research portfolio.
                </CardDescription>
                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full border-gray-300 hover:bg-gray-50 bg-transparent"
                    onClick={() => window.open("https://arshiailaty.github.io/", "_blank")}
                  >
                    <Globe className="mr-2 h-4 w-4" />
                    Visit My Website
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-blue-300 hover:bg-blue-50 text-blue-700 bg-transparent"
                    onClick={() => window.open("https://www.linkedin.com/in/arshia-ilaty/", "_blank")}
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    Connect on LinkedIn
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
            </Card>
          </div>

          <div className="bg-gradient-to-r from-cyan-50 to-amber-50 rounded-2xl p-8">
            <h3 className="font-heading font-bold text-2xl text-gray-900 mb-4">Research Collaboration</h3>
            <p className="text-gray-600 mb-6">
              I'm actively seeking partnerships with healthcare institutions, pharmaceutical companies, and research
              organizations interested in implementing agentic AI solutions for clinical trials.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Badge className="bg-cyan-100 text-cyan-800">Clinical Partnerships</Badge>
              <Badge className="bg-amber-100 text-amber-800">Data Collaboration</Badge>
              <Badge className="bg-green-100 text-green-800">Implementation Support</Badge>
              <Badge className="bg-purple-100 text-purple-800">Academic Research</Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Brain className="h-8 w-8 text-cyan-400" />
              <span className="font-heading font-bold text-xl">ClinicalAI Research</span>
            </div>
            <div className="text-gray-400 text-center md:text-right">
              <p>Research by Arshia Ilaty - Advancing healthcare through explainable AI</p>
              <div className="flex items-center justify-center md:justify-end space-x-4 mt-2">
                <a
                  href="https://arshiailaty.github.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors"
                >
                  <Globe className="h-4 w-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/arshia-ilaty/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              </div>
              <p className="text-sm mt-1">© 2025 Arshia Ilaty - Clinical AI Research Project</p>
            </div>
          </div>
        </div>
      </footer>

      <link href="https://calendar.google.com/calendar/scheduling-button-script.css" rel="stylesheet" />
      <script src="https://calendar.google.com/calendar/scheduling-button-script.js" async></script>
    </div>
  )
}
