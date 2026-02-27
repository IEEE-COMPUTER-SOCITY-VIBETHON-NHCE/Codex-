import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Sparkles, CheckCircle2 } from "lucide-react";

// Mock AI function to generate roadmap
function generateRoadmap(goal: string, level: string) {
  const baseRoadmap = [
    "Step 1: Learn Fundamentals",
    "Step 2: Practice Projects",
    "Step 3: Advanced Concepts",
    "Step 4: Mock Interviews",
    "Step 5: Build Portfolio",
  ];

  // Add level-specific modifications
  if (level === "beginner") {
    return [
      "Step 1: Understand Basic Concepts & Theory",
      "Step 2: Start with Simple Practice Problems",
      "Step 3: Build Small Mini Projects",
      "Step 4: Learn Version Control (Git)",
      "Step 5: Create Your First Portfolio Piece",
    ];
  } else if (level === "intermediate") {
    return baseRoadmap;
  } else {
    return [
      "Step 1: Master Advanced Data Structures",
      "Step 2: System Design Fundamentals",
      "Step 3: Build Complex Distributed Systems",
      "Step 4: Contribute to Open Source",
      "Step 5: Prepare for FAANG Interviews",
    ];
  }
}

const Roadmap = () => {
  const [goal, setGoal] = useState("");
  const [level, setLevel] = useState("");
  const [roadmap, setRoadmap] = useState<string[] | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!goal || !level) return;

    setIsGenerating(true);
    // Simulate AI generation delay
    setTimeout(() => {
      const generatedRoadmap = generateRoadmap(goal, level);
      setRoadmap(generatedRoadmap);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
              Create Your Personalized Roadmap
            </h1>
            <p className="text-muted-foreground mt-4 text-lg">
              Tell us about your goal, and we&apos;ll generate a customized learning path powered by AI.
            </p>
          </motion.div>

          {/* Input Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-border/50 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Generate Your Roadmap
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Goal Input */}
                <div className="space-y-2">
                  <Label htmlFor="goal">Enter your goal</Label>
                  <Input
                    id="goal"
                    placeholder="e.g., Become Full Stack Developer"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="h-12"
                  />
                </div>

                {/* Skill Level Dropdown */}
                <div className="space-y-2">
                  <Label htmlFor="level">Skill Level</Label>
                  <Select value={level} onValueChange={setLevel}>
                    <SelectTrigger id="level" className="h-12">
                      <SelectValue placeholder="Select your current level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Generate Button */}
                <Button
                  onClick={handleGenerate}
                  disabled={!goal || !level || isGenerating}
                  className="w-full h-12 text-lg bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600"
                >
                  {isGenerating ? (
                    <>
                      <Sparkles className="w-5 h-5 mr-2 animate-pulse" />
                      Generating Roadmap...
                    </>
                  ) : (
                    "Generate Roadmap"
                  )}
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Roadmap Display */}
          {roadmap && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-8"
            >
              <Card className="border-border/50 shadow-lg overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-blue-600/10 to-cyan-500/10">
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                    Your Personalized Roadmap
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    {roadmap.map((step, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                      >
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-bold text-primary">
                            {index + 1}
                          </span>
                        </div>
                        <p className="text-foreground font-medium pt-1">{step}</p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 flex justify-center">
                    <Button
                      onClick={() => setRoadmap(null)}
                      variant="outline"
                      className="gap-2"
                    >
                      Generate New Roadmap
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Roadmap;

