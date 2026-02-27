import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import {
  Brain,
  ArrowLeft,
  Search,
  Play,
  Trophy,
  Clock,
  Target,
  ChevronRight,
  Star,
  BookOpen,
  Calculator,
  Lightbulb,
  MessageSquare,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const aptitudeQuestions = [
  {
    id: 1,
    title: "Simple Interest",
    difficulty: "Easy",
    topic: "Quantitative Ability",
    solved: false,
    acceptance: "72.3%",
    timeLimit: "30s",
    description:
      "A sum of money at simple interest amounts to Rs. 780 in 3 years and to Rs. 840 in 4 years. Find the sum.",
  },
  {
    id: 2,
    title: "Profit and Loss",
    difficulty: "Easy",
    topic: "Quantitative Ability",
    solved: true,
    acceptance: "68.5%",
    timeLimit: "45s",
    description:
      "A merchant mixes 26 kg of rice at Rs. 20 per kg with 30 kg of rice at Rs. 36 per kg. At what price per kg should he sell the mixture to make a profit of 20%?",
  },
  {
    id: 3,
    title: "Number Series",
    difficulty: "Easy",
    topic: "Logical Reasoning",
    solved: true,
    acceptance: "65.2%",
    timeLimit: "20s",
    description:
      "Find the next number in the series: 2, 6, 12, 20, 30, ?",
  },
  {
    id: 4,
    title: "Coding Decoding",
    difficulty: "Medium",
    topic: "Logical Reasoning",
    solved: false,
    acceptance: "58.4%",
    timeLimit: "45s",
    description:
      "In a certain code language, 'DELHI' is written as 'CDKGH'. How will 'MUMBAI' be written in the same code?",
  },
  {
    id: 5,
    title: "Data Interpretation - Bar Chart",
    difficulty: "Medium",
    topic: "Data Interpretation",
    solved: false,
    acceptance: "52.1%",
    timeLimit: "90s",
    description:
      "The following bar chart shows the number of students in different departments of a college. If the total number of students is 2400, what percentage of students are in the Science department?",
  },
  {
    id: 6,
    title: "Percentage Problems",
    difficulty: "Easy",
    topic: "Quantitative Ability",
    solved: true,
    acceptance: "70.8%",
    timeLimit: "30s",
    description:
      "If 20% of a number is 50, what is 50% of that number?",
  },
  {
    id: 7,
    title: "Blood Relations",
    difficulty: "Medium",
    topic: "Logical Reasoning",
    solved: false,
    acceptance: "55.6%",
    timeLimit: "60s",
    description:
      "Pointing to a man, a woman said, 'His mother is the only daughter of my mother.' How is the woman related to the man?",
  },
  {
    id: 8,
    title: "Reading Comprehension",
    difficulty: "Medium",
    topic: "Verbal Ability",
    solved: false,
    acceptance: "48.2%",
    timeLimit: "180s",
    description:
      "Read the passage and answer: The passage discusses the impact of climate change on marine ecosystems. Based on the passage, which of the following is true?",
  },
  {
    id: 9,
    title: "Syllogisms",
    difficulty: "Medium",
    topic: "Logical Reasoning",
    solved: false,
    acceptance: "45.7%",
    timeLimit: "60s",
    description:
      "Statements: All roses are flowers. Some flowers fade quickly. Conclusions: I. Some roses fade quickly. II. All flowers are roses.",
  },
  {
    id: 10,
    title: "Time and Work",
    difficulty: "Medium",
    topic: "Quantitative Ability",
    solved: false,
    acceptance: "42.3%",
    timeLimit: "60s",
    description:
      "A and B can complete a work in 12 days. B and C can complete the same work in 16 days. In how many days can A, B, and C together complete the work?",
  },
  {
    id: 11,
    title: "Data Interpretation - Pie Chart",
    difficulty: "Hard",
    topic: "Data Interpretation",
    solved: false,
    acceptance: "35.8%",
    timeLimit: "120s",
    description:
      "The pie chart shows the distribution of a company's expenditure. If the total expenditure is Rs. 50 lakhs, find the difference between the expenditure on salaries and that on infrastructure.",
  },
  {
    id: 12,
    title: "Critical Reasoning",
    difficulty: "Hard",
    topic: "Verbal Ability",
    solved: false,
    acceptance: "32.4%",
    timeLimit: "90s",
    description:
      "Which of the following statements, if true, would most strengthen the argument?",
  },
];

const difficultyColors = {
  Easy: "text-green-600 bg-green-50 border-green-200",
  Medium: "text-yellow-600 bg-yellow-50 border-yellow-200",
  Hard: "text-red-600 bg-red-50 border-red-200",
};

const topics = [
  "All",
  "Quantitative Ability",
  "Logical Reasoning",
  "Data Interpretation",
  "Verbal Ability",
];

const topicIcons: Record<string, React.ElementType> = {
  "Quantitative Ability": Calculator,
  "Logical Reasoning": Lightbulb,
  "Data Interpretation": BarChart3,
  "Verbal Ability": MessageSquare,
};

export default function Aptitude() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");
  const navigate = useNavigate();

  const filteredQuestions = aptitudeQuestions.filter((question) => {
    const matchesSearch = question.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesTopic =
      selectedTopic === "All" || question.topic === selectedTopic;
    const matchesDifficulty =
      selectedDifficulty === "All" ||
      question.difficulty === selectedDifficulty;
    return matchesSearch && matchesTopic && matchesDifficulty;
  });

  const solvedCount = aptitudeQuestions.filter((q) => q.solved).length;
  const totalQuestions = aptitudeQuestions.length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" /> Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-code-orange" />
              <span className="font-bold text-foreground">Aptitude Training</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Solved: {solvedCount}/{totalQuestions}
            </div>
            <Progress
              value={(solvedCount / totalQuestions) * 100}
              className="w-24 h-2"
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-primary" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {totalQuestions}
                </p>
                <p className="text-xs text-muted-foreground">Total Questions</p>
              </div>
            </div>
          </div>
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Trophy className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {solvedCount}
                </p>
                <p className="text-xs text-muted-foreground">Solved</p>
              </div>
            </div>
          </div>
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-foreground">2m</p>
                <p className="text-xs text-muted-foreground">Avg. Time</p>
              </div>
            </div>
          </div>
          <div className="surface-glass rounded-xl p-4">
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-yellow-600" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {Math.round((solvedCount / totalQuestions) * 100)}%
                </p>
                <p className="text-xs text-muted-foreground">Accuracy</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {topics.map((topic) => {
              const Icon = topicIcons[topic];
              return (
                <Button
                  key={topic}
                  variant={selectedTopic === topic ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedTopic(topic)}
                  className="gap-1"
                >
                  {Icon && <Icon className="w-3 h-3" />}
                  {topic}
                </Button>
              );
            })}
          </div>
          <div className="flex gap-2">
            {["All", "Easy", "Medium", "Hard"].map((difficulty) => (
              <Button
                key={difficulty}
                variant={
                  selectedDifficulty === difficulty ? "default" : "outline"
                }
                size="sm"
                onClick={() => setSelectedDifficulty(difficulty)}
              >
                {difficulty}
              </Button>
            ))}
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-3">
          {filteredQuestions.map((question, index) => {
            const TopicIcon = topicIcons[question.topic];
            return (
              <motion.div
                key={question.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="surface-glass rounded-xl p-6 hover:border-primary/30 transition-colors cursor-pointer group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                        {question.id}. {question.title}
                      </h3>
                      {question.solved && (
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800"
                        >
                          Solved
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mb-3">
                      <Badge
                        variant="outline"
                        className={
                          difficultyColors[
                            question.difficulty as keyof typeof difficultyColors
                          ]
                        }
                      >
                        {question.difficulty}
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        {TopicIcon && <TopicIcon className="w-3 h-3" />}
                        {question.topic}
                      </span>
                      <span className="text-sm text-muted-foreground">•</span>
                      <span className="text-sm text-muted-foreground">
                        {question.acceptance} accuracy
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {question.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 ml-6">
                    <div className="text-right text-xs text-muted-foreground">
                      <div>{question.timeLimit}</div>
                    </div>
                    <Button 
                      size="sm" 
                      className="gap-2"
                      onClick={() => navigate(`/aptitude/${question.id}`)}
                    >
                      <Play className="w-3 h-3" />
                      Solve
                    </Button>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Load More Questions
          </Button>
        </div>
      </div>
    </div>
  );
}

