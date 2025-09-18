"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LegalLiteracyTree } from "@/components/legal-literacy-tree"
import { AchievementBadges } from "@/components/achievement-badges"
import { ClarityPointsTracker } from "@/components/clarity-points-tracker"
import { Award, Trophy, Target, TrendingUp, Star, Zap, Users } from "lucide-react"

// Mock user data
const mockUserData = {
  totalPoints: 2450,
  level: 8,
  nextLevelPoints: 3000,
  documentsAnalyzed: 12,
  streak: 7,
  rank: "Legal Explorer",
  achievements: [
    {
      id: "first-analysis",
      title: "First Steps",
      description: "Analyzed your first legal document",
      icon: "🎯",
      earned: true,
      earnedDate: "2024-01-15",
      rarity: "common",
    },
    {
      id: "contract-master",
      title: "Contract Master",
      description: "Analyzed 5 employment contracts",
      icon: "📋",
      earned: true,
      earnedDate: "2024-01-20",
      rarity: "uncommon",
    },
    {
      id: "question-asker",
      title: "Curious Mind",
      description: "Asked 25 questions about documents",
      icon: "❓",
      earned: true,
      earnedDate: "2024-01-22",
      rarity: "common",
    },
    {
      id: "streak-warrior",
      title: "Streak Warrior",
      description: "Maintained a 7-day learning streak",
      icon: "🔥",
      earned: true,
      earnedDate: "2024-01-25",
      rarity: "rare",
    },
    {
      id: "clause-detective",
      title: "Clause Detective",
      description: "Identified 50 risky clauses",
      icon: "🔍",
      earned: false,
      progress: 32,
      total: 50,
      rarity: "uncommon",
    },
    {
      id: "legal-scholar",
      title: "Legal Scholar",
      description: "Master all document types",
      icon: "🎓",
      earned: false,
      progress: 4,
      total: 8,
      rarity: "legendary",
    },
  ],
  recentActivity: [
    {
      type: "points",
      description: "Earned 150 points for analyzing Employment Contract",
      timestamp: "2 hours ago",
      points: 150,
    },
    {
      type: "achievement",
      description: "Unlocked 'Streak Warrior' achievement",
      timestamp: "1 day ago",
      achievement: "Streak Warrior",
    },
    {
      type: "level",
      description: "Reached Level 8 - Legal Explorer",
      timestamp: "3 days ago",
      level: 8,
    },
    {
      type: "points",
      description: "Earned 75 points for asking insightful questions",
      timestamp: "5 days ago",
      points: 75,
    },
  ],
  literacyTree: {
    totalBranches: 8,
    unlockedBranches: 5,
    branches: [
      { name: "Employment Contracts", level: 3, maxLevel: 5, unlocked: true },
      { name: "Rental Agreements", level: 2, maxLevel: 5, unlocked: true },
      { name: "Terms of Service", level: 4, maxLevel: 5, unlocked: true },
      { name: "Non-Disclosure Agreements", level: 1, maxLevel: 5, unlocked: true },
      { name: "Vendor Contracts", level: 2, maxLevel: 5, unlocked: true },
      { name: "Partnership Agreements", level: 0, maxLevel: 5, unlocked: false },
      { name: "Licensing Agreements", level: 0, maxLevel: 5, unlocked: false },
      { name: "Investment Contracts", level: 0, maxLevel: 5, unlocked: false },
    ],
  },
}

export function GamificationDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const progressToNextLevel = ((mockUserData.totalPoints % 500) / 500) * 100

  return (
    <div className="space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Star className="h-5 w-5 text-yellow-500" />
              <div>
                <p className="text-sm text-muted-foreground">Clarity Points</p>
                <p className="text-2xl font-bold">{mockUserData.totalPoints.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Level</p>
                <p className="text-2xl font-bold">{mockUserData.level}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-sm text-muted-foreground">Documents</p>
                <p className="text-2xl font-bold">{mockUserData.documentsAnalyzed}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-orange-500" />
              <div>
                <p className="text-sm text-muted-foreground">Streak</p>
                <p className="text-2xl font-bold">{mockUserData.streak} days</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Level Progress */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold">
                Level {mockUserData.level} - {mockUserData.rank}
              </h3>
              <p className="text-sm text-muted-foreground">
                {mockUserData.nextLevelPoints - mockUserData.totalPoints} points to next level
              </p>
            </div>
            <Badge variant="secondary" className="text-sm">
              {Math.round(progressToNextLevel)}% Complete
            </Badge>
          </div>
          <Progress value={progressToNextLevel} className="h-3" />
        </CardContent>
      </Card>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="tree">Literacy Tree</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockUserData.recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        {activity.type === "points" && <Star className="h-4 w-4 text-yellow-500" />}
                        {activity.type === "achievement" && <Award className="h-4 w-4 text-primary" />}
                        {activity.type === "level" && <Trophy className="h-4 w-4 text-green-500" />}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.description}</p>
                        <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                      </div>
                      {activity.points && (
                        <Badge variant="secondary" className="text-xs">
                          +{activity.points} pts
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Learning Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Document Types Mastered</span>
                    <span className="font-semibold">
                      {mockUserData.literacyTree.unlockedBranches}/{mockUserData.literacyTree.totalBranches}
                    </span>
                  </div>
                  <Progress
                    value={(mockUserData.literacyTree.unlockedBranches / mockUserData.literacyTree.totalBranches) * 100}
                    className="h-2"
                  />

                  <div className="flex justify-between items-center">
                    <span className="text-sm">Achievements Earned</span>
                    <span className="font-semibold">
                      {mockUserData.achievements.filter((a) => a.earned).length}/{mockUserData.achievements.length}
                    </span>
                  </div>
                  <Progress
                    value={
                      (mockUserData.achievements.filter((a) => a.earned).length / mockUserData.achievements.length) *
                      100
                    }
                    className="h-2"
                  />

                  <div className="pt-4 border-t">
                    <Button className="w-full" asChild>
                      <a href="/upload">Analyze Another Document</a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Points Breakdown */}
          <ClarityPointsTracker />
        </TabsContent>

        <TabsContent value="tree">
          <LegalLiteracyTree treeData={mockUserData.literacyTree} />
        </TabsContent>

        <TabsContent value="achievements">
          <AchievementBadges achievements={mockUserData.achievements} />
        </TabsContent>

        <TabsContent value="leaderboard">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Community Leaderboard
              </CardTitle>
              <p className="text-muted-foreground">See how you rank among other legal learners</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { rank: 1, name: "Sarah Chen", points: 8450, level: 15, badge: "Legal Master" },
                  { rank: 2, name: "Mike Rodriguez", points: 7230, level: 13, badge: "Contract Expert" },
                  { rank: 3, name: "Emma Thompson", points: 6890, level: 12, badge: "Document Detective" },
                  {
                    rank: 4,
                    name: "You",
                    points: mockUserData.totalPoints,
                    level: mockUserData.level,
                    badge: mockUserData.rank,
                  },
                  { rank: 5, name: "Alex Kim", points: 2100, level: 7, badge: "Legal Explorer" },
                ].map((user, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-4 p-4 border rounded-lg ${
                      user.name === "You" ? "border-primary bg-primary/5" : ""
                    }`}
                  >
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-sm">
                      {user.rank}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Level {user.level} • {user.badge}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{user.points.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">points</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
