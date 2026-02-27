import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Mic, MicOff, Send, MessageSquare, User, Code, ArrowLeft, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import FeedbackCard from "./FeedbackCard";

const interviewQuestions = {
  HR: [
    "Tell me about yourself.",
    "What are your strengths and weaknesses?",
    "Why do you want to work for this company?",
    "Where do you see yourself in 5 years?",
    "Tell me about a time you faced a challenge at work.",
  ],
  Technical: [
    "Explain the difference between Array and Linked List.",
    "What is the time complexity of Quick Sort?",
    "Describe the OSI model layers.",
    "What is the purpose of SQL indexes?",
    "Explain the concept of recursion with an example.",
  ],
};

const fillerWords = ["um", "uh", "like", "basically", "you know", "actually", "literally"];

function generateFeedback(answer) {
  const confidenceScore = Math.floor(Math.random() * (95 - 60 + 1)) + 60;
  const fluencyScore = Math.floor(Math.random() * (95 - 60 + 1)) + 60;
  const clarityScore = Math.floor(Math.random() * (95 - 60 + 1)) + 60;
  const grammarScore = Math.floor(Math.random() * (95 - 60 + 1)) + 60;
  const overallScore = Math.round((confidenceScore + fluencyScore + clarityScore + grammarScore) / 4);

  const suggestions = [
    "Try to maintain better eye contact and speak with more confidence.",
    "Work on reducing filler words to improve fluency.",
    "Structure your answers using the STAR method for better clarity.",
    "Practice speaking at a moderate pace - not too fast or slow.",
    "Include more specific examples to strengthen your responses.",
    "Work on your body language and posture during interviews.",
    "Try to avoid starting sentences with 'like' or 'um'.",
    "Use transition words to connect your ideas more smoothly.",
  ];

  const randomSuggestions = suggestions.sort(() => 0.5 - Math.random()).slice(0, 3);

  return {
    confidenceScore,
    fluencyScore,
    clarityScore,
    grammarScore,
    overallScore,
    suggestions: randomSuggestions,
  };
}

function countFillerWords(text) {
  const words = text.toLowerCase().split(/\s+/);
  const fillerCounts = {};
  
  fillerWords.forEach(filler => {
    const count = words.filter(word => word.includes(filler)).length;
    if (count > 0) {
      fillerCounts[filler] = count;
    }
  });
  
  return fillerCounts;
}

function highlightFillerWords(text) {
  let highlighted = text;
  fillerWords.forEach(filler => {
    const regex = new RegExp(`\\b${filler}\\b`, 'gi');
    highlighted = highlighted.replace(regex, `<span class="text-red-500 font-semibold bg-red-100 px-1 rounded">${filler}</span>`);
  });
  return highlighted;
}

export default function MockInterview() {
  const [interviewType, setInterviewType] = useState("HR");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [lastScore, setLastScore] = useState(null);
  const [improvement, setImprovement] = useState(0);
  const [recognition, setRecognition] = useState(null);

  const questions = interviewQuestions[interviewType];

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognizer = new SpeechRecognition();
      recognizer.continuous = true;
      recognizer.interimResults = true;
      recognizer.lang = 'en-US';
      
      recognizer.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setAnswer(prev => prev + ' ' + transcript);
      };
      
      recognizer.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };
      
      recognizer.onend = () => {
        setIsListening(false);
      };
      
      setRecognition(recognizer);
    }
  }, []);

  const toggleVoiceInput = () => {
    if (!recognition) {
      alert('Speech recognition is not supported in your browser. Please use Chrome.');
      return;
    }
    
    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
    setIsListening(!isListening);
  };

  const handleSubmit = () => {
    const newFeedback = generateFeedback(answer);
    setFeedback(newFeedback);
    
    if (lastScore !== null) {
      const improvementPercent = ((newFeedback.overallScore - lastScore) / lastScore * 100).toFixed(1);
      setImprovement(improvementPercent);
    } else {
      setImprovement(0);
    }
    
    setLastScore(newFeedback.overallScore);
    setShowFeedback(true);
  };

  const handleTypeChange = (type) => {
    setInterviewType(type);
    setCurrentQuestionIndex(0);
    setAnswer("");
    setShowFeedback(false);
    setFeedback(null);
  };

  const handleNewQuestion = () => {
    setCurrentQuestionIndex((prev) => (prev + 1) % questions.length);
    setAnswer("");
    setShowFeedback(false);
    setFeedback(null);
  };

  const fillerCounts = countFillerWords(answer);
  const totalFillerWords = Object.values(fillerCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <a href="/" className="gap-2">
                <ArrowLeft className="w-4 h-4" /> Back
              </a>
            </Button>
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-code-purple" />
              <span className="font-bold text-foreground">Mock Interview</span>
            </div>
          </div>
          <Badge variant="outline" className="bg-code-purple/10 text-code-purple border-code-purple/20">
            Practice Mode
          </Badge>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Interview Type Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Card className="border-border/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center gap-2">
                <User className="w-5 h-5" />
                Interview Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button
                  variant={interviewType === "HR" ? "default" : "outline"}
                  onClick={() => handleTypeChange("HR")}
                  className="gap-2"
                >
                  <User className="w-4 h-4" />
                  HR Interview
                </Button>
                <Button
                  variant={interviewType === "Technical" ? "default" : "outline"}
                  onClick={() => handleTypeChange("Technical")}
                  className="gap-2"
                >
                  <Code className="w-4 h-4" />
                  Technical Interview
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Question Display */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card className="border-border/50 bg-gradient-to-r from-code-purple/5 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Question {currentQuestionIndex + 1} of {questions.length}</p>
                  <h2 className="text-xl font-semibold text-foreground">
                    {questions[currentQuestionIndex]}
                  </h2>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNewQuestion}
                  className="ml-4"
                >
                  Next Question
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Answer Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <Card className="border-border/50">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Your Answer
                </span>
                {totalFillerWords > 0 && (
                  <Badge variant="destructive" className="gap-1">
                    {totalFillerWords} filler word{totalFillerWords > 1 ? 's' : ''}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Textarea
                  placeholder="Type your answer here or use voice input..."
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="min-h-[200px] resize-none pr-16 text-base"
                />
                <Button
                  variant={isListening ? "destructive" : "outline"}
                  size="sm"
                  onClick={toggleVoiceInput}
                  className="absolute bottom-3 right-3 gap-1"
                >
                  {isListening ? (
                    <>
                      <MicOff className="w-4 h-4" />
                      Stop
                    </>
                  ) : (
                    <>
                      <Mic className="w-4 h-4" />
                      Voice
                    </>
                  )}
                </Button>
              </div>
              
              {isListening && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 flex items-center gap-2 text-sm text-red-500"
                >
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                  </span>
                  Listening... Speak now
                </motion.div>
              )}

              {/* Filler Words Display */}
              {totalFillerWords > 0 && !showFeedback && (
                <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="text-sm font-medium text-red-700 mb-2">Filler Words Detected:</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(fillerCounts).map(([word, count]) => (
                      <Badge key={word} variant="secondary" className="bg-red-100 text-red-700">
                        "{word}": {count}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Submit Button */}
        {!showFeedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-center"
          >
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={!answer.trim()}
              className="gap-2 px-8"
            >
              <Send className="w-4 h-4" />
              Submit Answer & Get Feedback
            </Button>
          </motion.div>
        )}

        {/* Feedback Section */}
        {showFeedback && feedback && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Improvement Banner */}
            {improvement !== 0 && (
              <div className={`p-4 rounded-lg border ${improvement > 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <p className={`text-center font-medium ${improvement > 0 ? 'text-green-700' : 'text-red-700'}`}>
                  {improvement > 0 ? `⬆ Your overall score improved by ${improvement}%` : `⬇ Your overall score decreased by ${Math.abs(improvement)}%`}
                </p>
              </div>
            )}

            {/* Your Answer with Highlights */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Your Answer (with filler words highlighted)</CardTitle>
              </CardHeader>
              <CardContent>
                <div 
                  className="p-4 bg-muted/50 rounded-lg text-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: highlightFillerWords(answer) || 'No answer provided' }}
                />
                {totalFillerWords > 0 && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-medium">Filler Word Count:</span>
                    <Badge variant="outline" className="text-red-500 border-red-300">
                      {totalFillerWords}
                    </Badge>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Feedback Card */}
            <FeedbackCard feedback={feedback} />

            {/* Try Another Button */}
            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={handleNewQuestion}
                className="gap-2"
              >
                Try Another Question
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  setAnswer("");
                  setShowFeedback(false);
                  setFeedback(null);
                }}
                className="gap-2"
              >
                <Send className="w-4 h-4" />
                Retry This Question
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

