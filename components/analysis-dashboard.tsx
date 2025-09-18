"use client";

import { useState } from "react";
import { RiskRadar } from "@/components/risk-radar";
import { DocumentChat } from "@/components/document-chat";
import { ClauseAnalysis } from "@/components/clause-analysis";
import { PrecedentComparator } from "@/components/precedent-comparator";
import { InteractiveDocumentViewer } from "@/components/interactive-document-viewer";
import {
  FileText,
  Brain,
  AlertTriangle,
  CheckCircle,
  Clock,
  Users,
  Calendar,
  MessageSquare,
  Zap,
  ThumbsUp,
  BarChart,
  LayoutDashboard,
  ListChecks,
  Scale,
  BookOpen,
  Shield,
  Target,
  Bell,
} from "lucide-react";

interface AnalysisDashboardProps {
  documentId: string;
}

// Mock data for demo
const mockAnalysis = {
  documentName: "Employment Agreement - Software Developer.pdf",
  documentType: "Employment Contract",
  analysisComplete: true,
  overallRisk: "medium",
  riskScore: 65,
  keyFindings: [
    {
      type: "warning",
      title: "Non-Compete Clause",
      clauseName: "Restrictive Covenants - Section 8.1",
      plainEnglish:
        "You cannot work for competitors or start a competing business for 2 years after leaving this job.",
      severity: "high",
      riskLevel: "High Risk",
    },
    {
      type: "info",
      title: "Salary Review",
      clauseName: "Compensation Review - Section 4.3",
      plainEnglish:
        "Your salary will be reviewed annually with potential for increases based on performance.",
      severity: "low",
      riskLevel: "Low Risk",
    },
    {
      type: "warning",
      title: "Termination Notice",
      clauseName: "Employment Termination - Section 12.1",
      plainEnglish:
        "Either you or the company can end this job with just 2 weeks' written notice, for any reason.",
      severity: "medium",
      riskLevel: "Medium Risk",
    },
  ],
  clauses: [
    {
      id: "1",
      title: "Non-Compete Agreement",
      originalText:
        "The Employee shall not, during the term of employment and for a period of twenty-four (24) months thereafter, directly or indirectly engage in any business that competes with the Company...",
      plainEnglish:
        "You cannot work for competitors or start a competing business for 2 years after leaving this job.",
      riskLevel: "high",
      category: "Restrictive Covenants",
    },
    {
      id: "2",
      title: "Compensation Structure",
      originalText:
        "The Company shall pay Employee an annual base salary of $85,000, payable in accordance with the Company's standard payroll practices...",
      plainEnglish:
        "Your yearly salary is $85,000, paid according to the company's regular pay schedule.",
      riskLevel: "low",
      category: "Compensation",
    },
    {
      id: "3",
      title: "Termination Clause",
      originalText:
        "Either party may terminate this Agreement at any time with or without cause upon two (2) weeks' written notice...",
      plainEnglish:
        "Either you or the company can end this job with just 2 weeks' written notice, for any reason.",
      riskLevel: "medium",
      category: "Termination",
    },
  ],
};

export function AnalysisDashboard({ documentId }: AnalysisDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");

  // Updated tabs with proper icons
  const tabs = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "document", label: "Document", icon: FileText },
    { id: "clauses", label: "Clauses", icon: ListChecks },
    { id: "chat", label: "Q&A", icon: MessageSquare },
    { id: "compare", label: "Compare", icon: Scale },
    { id: "summary", label: "Summary", icon: BookOpen },
  ];

  const getRiskBadgeStyles = (risk: string) => {
    switch (risk) {
      case "high":
        return "bg-red-900/30 text-red-300 border-red-500/40 shadow-red-500/20";
      case "medium":
        return "bg-yellow-900/30 text-yellow-300 border-yellow-500/40 shadow-yellow-500/20";
      case "low":
        return "bg-green-900/30 text-green-300 border-green-500/40 shadow-green-500/20";
      default:
        return "bg-gray-900/30 text-gray-300 border-gray-500/40 shadow-gray-500/20";
    }
  };

  const getSeverityBadgeStyles = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-900/30 text-red-300 border-red-500/50";
      case "medium":
        return "bg-yellow-900/30 text-yellow-300 border-yellow-500/50";
      case "low":
        return "bg-green-900/30 text-green-300 border-green-500/50";
      default:
        return "bg-gray-900/30 text-gray-300 border-gray-500/50";
    }
  };

  // Stat cards data
  const statCards = [
    {
      icon: FileText,
      label: "Clauses Analyzed",
      value: "12",
      iconColor: "text-blue-400",
      hoverIconColor: "text-blue-300",
      glowColor: "bg-blue-400/20",
      borderHover: "hover:border-blue-500/30",
      shadowHover: "hover:shadow-blue-500/20",
    },
    {
      icon: AlertTriangle,
      label: "Risk Factors",
      value: "3",
      iconColor: "text-red-400",
      hoverIconColor: "text-red-300",
      glowColor: "bg-red-400/20",
      borderHover: "hover:border-red-500/30",
      shadowHover: "hover:shadow-red-500/20",
    },
    {
      icon: ThumbsUp,
      label: "Favorable Terms",
      value: "7",
      iconColor: "text-green-400",
      hoverIconColor: "text-green-300",
      glowColor: "bg-green-400/20",
      borderHover: "hover:border-green-500/30",
      shadowHover: "hover:shadow-green-500/20",
    },
    {
      icon: BarChart,
      label: "Clarity Score",
      value: "85%",
      iconColor: "text-yellow-400",
      hoverIconColor: "text-yellow-300",
      glowColor: "bg-yellow-400/20",
      borderHover: "hover:border-yellow-500/30",
      shadowHover: "hover:shadow-yellow-500/20",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Glassmorphism Document Header */}
      <div className="mb-8">
        <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 shadow-2xl hover:shadow-3xl hover:bg-gray-800/40 transition-all duration-300 group">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            {/* Left Section - Document Info */}
            <div className="flex-1 min-w-0">
              {/* Document Name */}
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-3 truncate group-hover:text-yellow-50 transition-colors duration-300">
                {mockAnalysis.documentName}
              </h1>

              {/* Document Type Badge */}
              <div className="mb-4">
                <span className="inline-flex items-center px-4 py-2 bg-gray-700/50 backdrop-blur-sm text-yellow-400 text-sm font-medium rounded-full border border-gray-600/50 shadow-lg">
                  <FileText className="h-4 w-4 mr-2" />
                  {mockAnalysis.documentType}
                </span>
              </div>

              {/* Metadata Row */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                {/* Analysis Timestamp */}
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span>Analyzed 2 minutes ago</span>
                </div>

                {/* AI Status Badge */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-green-900/20 backdrop-blur-sm text-green-400 text-sm font-medium rounded-full border border-green-500/30 shadow-lg">
                    <div className="relative">
                      <CheckCircle className="h-4 w-4" />
                      <div className="absolute inset-0 bg-green-400/20 rounded-full blur-sm"></div>
                    </div>
                    <span>AI Analysis Complete</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Risk Assessment */}
            <div className="flex flex-col items-end gap-2">
              {/* AI Brain Icon with Status */}
              <div className="flex items-center gap-2 mb-2">
                <div className="relative">
                  <Brain className="h-6 w-6 text-yellow-500" />
                  <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-md"></div>
                </div>
                <span className="text-sm font-medium text-gray-300">
                  Powered by AI
                </span>
              </div>

              {/* Large Risk Badge */}
              <div
                className={`
                px-6 py-3 text-lg font-bold rounded-xl border backdrop-blur-sm shadow-xl
                transition-all duration-300 hover:scale-105 hover:shadow-2xl
                ${getRiskBadgeStyles(mockAnalysis.overallRisk)}
              `}
              >
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  <span>{mockAnalysis.overallRisk.toUpperCase()} RISK</span>
                </div>

                {/* Risk Score Indicator */}
                <div className="mt-2 text-xs opacity-80">
                  Score: {mockAnalysis.riskScore}/100
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Bottom Accent Line */}
          <div className="mt-6 h-px bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent"></div>
        </div>

        {/* Responsive Glassmorphism Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`
                  bg-gray-800/40 backdrop-blur-xl rounded-xl p-6 border border-gray-700/50 
                  hover:bg-gray-800/60 transition-all duration-300 group cursor-pointer
                  hover:-translate-y-1 hover:shadow-xl ${stat.borderHover} ${stat.shadowHover}
                `}
              >
                <div className="flex items-center gap-4">
                  {/* Icon with Glow Effect */}
                  <div className="relative flex-shrink-0">
                    <Icon
                      className={`
                        h-6 w-6 transition-all duration-300 
                        ${stat.iconColor} group-hover:${stat.hoverIconColor} 
                        group-hover:scale-110 group-hover:drop-shadow-lg
                      `}
                    />
                    {/* Glow effect on hover */}
                    <div
                      className={`
                      absolute inset-0 rounded-full blur-md opacity-0 
                      group-hover:opacity-100 transition-opacity duration-300 
                      ${stat.glowColor}
                    `}
                    ></div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-medium mb-1">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-bold text-white group-hover:text-gray-50 transition-colors duration-300">
                      {stat.value}
                    </p>
                  </div>
                </div>

                {/* Optional subtle background pattern */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent rounded-xl pointer-events-none"></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Glassmorphism Tab Navigation */}
      <div className="space-y-6">
        <div className="bg-gray-800/30 backdrop-blur-xl rounded-2xl p-2 border border-gray-700/50 shadow-lg">
          <nav className="flex gap-2 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    group relative flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm 
                    whitespace-nowrap transition-all duration-300 min-w-fit
                    ${
                      isActive
                        ? "bg-yellow-500/20 text-yellow-400 font-bold border border-yellow-500/40 shadow-lg shadow-yellow-500/20"
                        : "text-gray-400 hover:text-gray-300 hover:bg-gray-700/30 border border-transparent"
                    }
                  `}
                >
                  {/* Icon with glow effect */}
                  <div className="relative">
                    <Icon
                      className={`
                      h-4 w-4 transition-all duration-300 
                      ${
                        isActive
                          ? "text-yellow-400"
                          : "text-gray-400 group-hover:text-yellow-400"
                      }
                      group-hover:scale-110
                    `}
                    />

                    {/* Glow effect on active and hover */}
                    <div
                      className={`
                      absolute inset-0 bg-yellow-400/20 rounded-full blur-sm transition-opacity duration-300
                      ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-60"
                      }
                    `}
                    ></div>
                  </div>

                  {/* Label */}
                  <span
                    className={`
                    transition-all duration-300
                    ${
                      isActive
                        ? "text-yellow-400"
                        : "group-hover:text-yellow-400"
                    }
                  `}
                  >
                    {tab.label}
                  </span>

                  {/* Active indicator line */}
                  {isActive && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-yellow-400 rounded-full animate-pulse"></div>
                  )}

                  {/* Subtle background glow for active tab */}
                  {isActive && (
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/5 via-yellow-400/10 to-yellow-500/5 rounded-xl -z-10"></div>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content with Fade Transition */}
        <div className="relative">
          <div
            className={`
            transition-all duration-500 ease-in-out
            ${
              activeTab
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }
          `}
          >
            {activeTab === "overview" && (
              <div className="space-y-8 animate-fadeIn">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Risk Assessment with Circular Chart */}
                  <div className="lg:col-span-1">
                    <div className="bg-gray-800/40 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 shadow-xl">
                      <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-6">
                        <div className="relative">
                          <Shield className="h-6 w-6 text-yellow-500" />
                          <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-md"></div>
                        </div>
                        Risk Assessment
                      </h3>

                      {/* Circular Risk Score */}
                      <div className="flex flex-col items-center mb-6">
                        <div className="relative w-32 h-32 mb-4">
                          {/* Background Circle */}
                          <svg
                            className="w-32 h-32 transform -rotate-90"
                            viewBox="0 0 120 120"
                          >
                            <circle
                              cx="60"
                              cy="60"
                              r="50"
                              stroke="rgba(75, 85, 99, 0.3)"
                              strokeWidth="8"
                              fill="none"
                            />
                            {/* Progress Circle */}
                            <circle
                              cx="60"
                              cy="60"
                              r="50"
                              stroke="#FCD34D"
                              strokeWidth="8"
                              fill="none"
                              strokeLinecap="round"
                              strokeDasharray={`${
                                (mockAnalysis.riskScore / 100) * 314
                              } 314`}
                              className="transition-all duration-1000 ease-out"
                              style={{
                                filter:
                                  "drop-shadow(0 0 8px rgba(252, 211, 77, 0.3))",
                              }}
                            />
                          </svg>

                          {/* Center Score */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-white">
                              {mockAnalysis.riskScore}
                            </span>
                            <span className="text-sm text-gray-400">/ 100</span>
                          </div>
                        </div>

                        {/* Risk Level Badge */}
                        <div className="px-4 py-2 bg-yellow-900/30 text-yellow-300 border border-yellow-500/40 rounded-full text-sm font-semibold">
                          Moderate Risk
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-400">Risk Level</span>
                          <span className="text-yellow-400 font-medium">
                            {mockAnalysis.riskScore}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-700/50 rounded-full h-3 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full transition-all duration-1000 ease-out shadow-lg"
                            style={{
                              width: `${mockAnalysis.riskScore}%`,
                              boxShadow: "0 0 12px rgba(252, 211, 77, 0.4)",
                            }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-2">
                          Based on industry standards and legal precedents
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Key Findings Section */}
                  <div className="lg:col-span-2">
                    <div className="bg-gray-800/40 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 shadow-xl">
                      <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-6">
                        <div className="relative">
                          <AlertTriangle className="h-6 w-6 text-yellow-500" />
                          <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-md"></div>
                        </div>
                        Key Findings
                      </h3>

                      <div className="space-y-4">
                        {mockAnalysis.keyFindings.map((finding, index) => (
                          <div
                            key={index}
                            className="group p-6 bg-gray-700/20 backdrop-blur-sm rounded-xl border border-gray-600/30 hover:border-gray-500/50 hover:bg-gray-700/30 transition-all duration-300"
                          >
                            <div className="flex items-start gap-4">
                              <div className="flex-shrink-0">
                                {finding.type === "warning" ? (
                                  <div className="relative">
                                    <AlertTriangle className="h-6 w-6 text-yellow-500" />
                                    <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                  </div>
                                ) : (
                                  <div className="relative">
                                    <CheckCircle className="h-6 w-6 text-green-500" />
                                    <div className="absolute inset-0 bg-green-500/20 rounded-full blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                  </div>
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3 mb-2">
                                  <h4 className="font-bold text-white text-lg group-hover:text-gray-100 transition-colors duration-300">
                                    {finding.title}
                                  </h4>
                                  <span
                                    className={`
                                    px-3 py-1 text-xs font-semibold rounded-full border backdrop-blur-sm
                                    ${getSeverityBadgeStyles(finding.severity)}
                                  `}
                                  >
                                    {finding.riskLevel}
                                  </span>
                                </div>

                                <p className="text-sm text-gray-500 mb-3 font-medium">
                                  {finding.clauseName}
                                </p>

                                <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                                  {finding.plainEnglish}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="bg-gray-800/40 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50 shadow-xl">
                  <h3 className="flex items-center gap-3 text-xl font-bold text-white mb-6">
                    <div className="relative">
                      <Target className="h-6 w-6 text-yellow-500" />
                      <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-md"></div>
                    </div>
                    Recommended Actions
                  </h3>

                  <div className="grid md:grid-cols-3 gap-6">
                    <button className="group p-6 bg-gray-700/20 backdrop-blur-sm rounded-xl border border-gray-600/30 hover:border-yellow-500/50 hover:bg-gray-700/30 hover:-translate-y-1 transition-all duration-300 text-left">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative">
                          <MessageSquare className="h-8 w-8 text-yellow-500 group-hover:scale-110 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-lg mb-2 group-hover:text-yellow-100 transition-colors duration-300">
                        Ask About Non-Compete
                      </h4>
                      <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                        Get detailed explanations about the 24-month restriction
                        period and potential alternatives
                      </p>
                    </button>

                    <button className="group p-6 bg-gray-700/20 backdrop-blur-sm rounded-xl border border-gray-600/30 hover:border-yellow-500/50 hover:bg-gray-700/30 hover:-translate-y-1 transition-all duration-300 text-left">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative">
                          <Scale className="h-8 w-8 text-yellow-500 group-hover:scale-110 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-lg mb-2 group-hover:text-yellow-100 transition-colors duration-300">
                        Compare with Industry
                      </h4>
                      <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                        See how this contract compares to industry standards and
                        similar agreements
                      </p>
                    </button>

                    <button className="group p-6 bg-gray-700/20 backdrop-blur-sm rounded-xl border border-gray-600/30 hover:border-yellow-500/50 hover:bg-gray-700/30 hover:-translate-y-1 transition-all duration-300 text-left">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="relative">
                          <Bell className="h-8 w-8 text-yellow-500 group-hover:scale-110 transition-transform duration-300" />
                          <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                      </div>
                      <h4 className="font-bold text-white text-lg mb-2 group-hover:text-yellow-100 transition-colors duration-300">
                        Set Reminders
                      </h4>
                      <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                        Track important dates, review periods, and contract
                        milestones
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "document" && (
              <div className="animate-fadeIn">
                <InteractiveDocumentViewer clauses={mockAnalysis.clauses} />
              </div>
            )}

            {activeTab === "clauses" && (
              <div className="animate-fadeIn">
                <ClauseAnalysis clauses={mockAnalysis.clauses} />
              </div>
            )}

            {activeTab === "chat" && (
              <div className="animate-fadeIn">
                <DocumentChat documentName={mockAnalysis.documentName} />
              </div>
            )}

            {activeTab === "compare" && (
              <div className="animate-fadeIn">
                <PrecedentComparator documentType={mockAnalysis.documentType} />
              </div>
            )}

            {activeTab === "summary" && (
              <div className="animate-fadeIn">
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Executive Summary
                  </h3>
                  <div className="prose max-w-none text-gray-300">
                    <p className="text-gray-400 mb-4">
                      This employment agreement contains several standard
                      clauses typical of software developer contracts, with some
                      areas of concern that warrant attention.
                    </p>
                    <h4 className="font-semibold mb-2 text-white">
                      Key Highlights:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-300 list-disc list-inside">
                      <li>
                        Competitive base salary of $85,000 with guaranteed
                        annual reviews
                      </li>
                      <li>
                        Standard benefits package including health insurance and
                        401(k)
                      </li>
                      <li>
                        Flexible work arrangements with remote work options
                      </li>
                    </ul>
                    <h4 className="font-semibold mb-2 mt-4 text-white">
                      Areas of Concern:
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-300 list-disc list-inside">
                      <li>
                        24-month non-compete period exceeds industry standard
                      </li>
                      <li>Limited termination notice period (2 weeks)</li>
                      <li>Broad intellectual property assignment clause</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }

        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
