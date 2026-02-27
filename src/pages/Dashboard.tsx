import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code2, Brain, MessageSquare, Terminal, TrendingUp,
  Trophy, Clock, ChevronRight, BookOpen, Target, Flame,
  ArrowLeft, Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const modules = [
  {
    id: "coding",
    icon: Code2,
    label: "Coding",
    color: "text-code-green",
    bgColor: "bg-code-green/10",
    borderColor: "border-code-green/20",
    progress: 42,
    topics: [
      { name: "Arrays & Strings", problems: 45, solved: 18 },
      { name: "Linked Lists", problems: 30, solved: 12 },
      { name: "Trees & Graphs", problems: 50, solved: 8 },
      { name: "Dynamic Programming", problems: 40, solved: 5 },
      { name: "System Design", problems: 20, solved: 3 },
    ],
  },
  {
    id: "aptitude",
    icon: Brain,
    label: "Aptitude",
    color: "text-code-orange",
    bgColor: "bg-code-orange/10",
    borderColor: "border-code-orange/20",
    progress: 58,
    topics: [
      { name: "Quantitative Ability", problems: 100, solved: 62 },
      { name: "Logical Reasoning", problems: 80, solved: 45 },
      { name: "Data Interpretation", problems: 50, solved: 28 },
      { name: "Verbal Ability", problems: 60, solved: 35 },
    ],
  },
  {
    id: "communication",
    icon: MessageSquare,
    label: "Communication",
    color: "text-code-purple",
    bgColor: "bg-code-purple/10",
    borderColor: "border-code-purple/20",
    progress: 35,
    topics: [
      { name: "Mock Interviews", problems: 20, solved: 7 },
      { name: "Group Discussion", problems: 15, solved: 5 },
      { name: "Presentation Skills", problems: 10, solved: 3 },
      { name: "Email Writing", problems: 25, solved: 10 },
    ],
  },
];

const stats = [
  { icon: Flame, label: "Day Streak", value: "12", color: "text-code-orange" },
  { icon: Trophy, label: "Problems Solved", value: "156", color: "text-primary" },
  { icon: Clock, label: "Hours Practiced", value: "48", color: "text-code-purple" },
  { icon: Target, label: "Accuracy", value: "78%", color: "text-code-green" },
];

export default function Dashboard() {
  const [activeModule, setActiveModule] = useState("coding");
  const currentModule = modules.find((m) => m.id === activeModule)!;
  const ModuleIcon = currentModule.icon;

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
              <ArrowLeft className="w-4 h-4" /> Home
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="font-bold text-foreground text-sm">SkillForge</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-xs font-bold text-primary">CS</span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="surface-glass rounded-xl p-4"
            >
              <div className="flex items-center gap-3">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Module Tabs */}
        <div className="flex gap-2 mb-8">
          {modules.map((m) => {
            const Icon = m.icon;
            const isActive = activeModule === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModule(m.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? `${m.bgColor} ${m.color} border ${m.borderColor}`
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <Icon className="w-4 h-4" />
                {m.label}
              </button>
            );
          })}
        </div>

        {/* Module Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Progress Overview */}
          <motion.div
            key={activeModule}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="surface-glass rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className={`p-2 rounded-lg ${currentModule.bgColor}`}>
                <ModuleIcon className={`w-5 h-5 ${currentModule.color}`} />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{currentModule.label}</h3>
                <p className="text-xs text-muted-foreground">Overall Progress</p>
              </div>
            </div>

            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Completion</span>
              <span className={`font-mono font-bold ${currentModule.color}`}>
                {currentModule.progress}%
              </span>
            </div>
            <Progress value={currentModule.progress} className="h-2 mb-6" />

            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Total Topics</span>
                <span className="text-foreground">{currentModule.topics.length}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Total Problems</span>
                <span className="text-foreground">
                  {currentModule.topics.reduce((s, t) => s + t.problems, 0)}
                </span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Solved</span>
                <span className={currentModule.color}>
                  {currentModule.topics.reduce((s, t) => s + t.solved, 0)}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Topics List */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Topics
            </h3>
            {currentModule.topics.map((topic, i) => {
              const pct = Math.round((topic.solved / topic.problems) * 100);
              return (
                <motion.div
                  key={topic.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="surface-glass rounded-xl p-4 flex items-center justify-between group cursor-pointer hover:border-primary/30 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-sm font-medium text-foreground">{topic.name}</h4>
                      <span className="text-xs text-muted-foreground font-mono">
                        {topic.solved}/{topic.problems}
                      </span>
                    </div>
                    <Progress value={pct} className="h-1.5" />
                  </div>
                  <div className="ml-6 flex items-center gap-3">
                    <span className={`text-xs font-mono ${currentModule.color}`}>{pct}%</span>
                    <Button size="sm" variant="ghost" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-3 h-3 mr-1" /> Practice
                    </Button>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                </motion.div>
              );
            })}

            <div className="pt-4">
              <Button className="gap-2">
                <TrendingUp className="w-4 h-4" /> View Detailed Analytics
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
