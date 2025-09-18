"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { TrendingUp, Clock, MessageSquare, AlertTriangle, Target, Award } from "lucide-react"

interface Stats {
  totalTimeSpent: string
  questionsAsked: number
  clausesReviewed: number
  riskFactorsIdentified: number
  favoriteDocumentType: string
  averageRiskScore: number
}

interface LearningInsightsProps {
  stats: Stats
}

// Mock data for charts
const weeklyActivity = [
  { day: "Mon", documents: 2, points: 150 },
  { day: "Tue", documents: 1, points: 100 },
  { day: "Wed", documents: 3, points: 225 },
  { day: "Thu", documents: 0, points: 0 },
  { day: "Fri", documents: 2, points: 175 },
  { day: "Sat", documents: 1, points: 125 },
  { day: "Sun", documents: 3, points: 250 },
]

const documentTypes = [
  { name: "Employment Contracts", value: 40, color: "#6366f1" },
  { name: "Rental Agreements", value: 25, color: "#84cc16" },
  { name: "Vendor Contracts", value: 20, color: "#f59e0b" },
  { name: "NDAs", value: 15, color: "#ef4444" },
]

export function LearningInsights({ stats }: LearningInsightsProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Learning Insights
          </CardTitle>
          <p className="text-muted-foreground">Detailed analytics about your legal document learning journey</p>
        </CardHeader>
      </Card>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold">Time Spent</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalTimeSpent}</p>
            <p className="text-xs text-muted-foreground">learning this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare className="h-4 w-4 text-secondary" />
              <span className="text-sm font-semibold">Questions</span>
            </div>
            <p className="text-2xl font-bold">{stats.questionsAsked}</p>
            <p className="text-xs text-muted-foreground">asked total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="h-4 w-4 text-green-500" />
              <span className="text-sm font-semibold">Clauses</span>
            </div>
            <p className="text-2xl font-bold">{stats.clausesReviewed}</p>
            <p className="text-xs text-muted-foreground">reviewed total</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-semibold">Risk Factors</span>
            </div>
            <p className="text-2xl font-bold">{stats.riskFactorsIdentified}</p>
            <p className="text-xs text-muted-foreground">identified</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weekly Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Weekly Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="documents" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Document Types Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Document Types</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={documentTypes}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {documentTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Learning Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Learning Progress Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Document Analysis Skills</span>
                <span className="text-sm text-muted-foreground">85%</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Risk Assessment Accuracy</span>
                <span className="text-sm text-muted-foreground">72%</span>
              </div>
              <Progress value={72} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Legal Terminology Understanding</span>
                <span className="text-sm text-muted-foreground">68%</span>
              </div>
              <Progress value={68} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Question Asking Quality</span>
                <span className="text-sm text-muted-foreground">91%</span>
              </div>
              <Progress value={91} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Personalized Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <h4 className="font-semibold mb-2">Focus Area: Legal Terminology</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Your understanding of legal terminology could be improved. Try analyzing more complex documents.
              </p>
              <Badge variant="outline">Recommended Action</Badge>
            </div>
            <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-lg">
              <h4 className="font-semibold mb-2">Strength: Question Quality</h4>
              <p className="text-sm text-muted-foreground mb-3">
                You excel at asking insightful questions. Keep up the great work!
              </p>
              <Badge variant="secondary">Keep It Up</Badge>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold mb-2">Opportunity: Document Variety</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Try analyzing different types of documents to unlock new branches in your literacy tree.
              </p>
              <Badge variant="outline">Growth Opportunity</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
