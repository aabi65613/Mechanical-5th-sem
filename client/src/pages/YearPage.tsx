import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, ArrowLeft } from "lucide-react";

interface Question {
  id: string;
  questionNumber: number;
  question: string;
  answer: string;
  chapter: string;
  topic: string;
  formula: string;
  difficulty: "easy" | "medium" | "hard";
  repeatedIn: Array<{ year: number; questionId: string }>;
}

interface YearData {
  year: number;
  questions: Question[];
}

interface Syllabus {
  chapters: Array<{
    id: string;
    name: string;
    topics: Array<{ id: string; name: string }>;
  }>;
}

export default function YearPage() {
  const [match, params] = useRoute("/:year");
  const [data, setData] = useState<YearData | null>(null);
  const [syllabus, setSyllabus] = useState<Syllabus | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const year = params?.year ? parseInt(params.year) : null;

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [yearRes, syllabusRes] = await Promise.all([
          fetch(`/data/${year}.json`),
          fetch(`/data/syllabus.json`),
        ]);

        const yearData = await yearRes.json();
        const syllabusData = await syllabusRes.json();

        setData(yearData);
        setSyllabus(syllabusData);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (year) {
      loadData();
    }
  }, [year]);

  const getChapterName = (chapterId: string) => {
    return syllabus?.chapters.find((ch) => ch.id === chapterId)?.name || chapterId;
  };

  const getTopicName = (chapterId: string, topicId: string) => {
    const chapter = syllabus?.chapters.find((ch) => ch.id === chapterId);
    return chapter?.topics.find((t) => t.id === topicId)?.name || topicId;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "hard":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading questions...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
        <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
          <div className="container mx-auto px-4 py-6">
            <Link href="/">
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Year {year}</h1>
          </div>
        </header>
        <main className="container mx-auto px-4 py-12">
          <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <CardContent className="p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No data available for {year}. Please add questions to data/{year}.json
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Questions - {year}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {data.questions.length} questions available
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-4">
          {data.questions.map((question) => (
            <Card
              key={question.id}
              className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() =>
                  setExpandedId(expandedId === question.id ? null : question.id)
                }
                className="w-full text-left"
              >
                <CardHeader className="pb-3 cursor-pointer hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                          Q{question.questionNumber}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2 py-1 rounded ${getDifficultyColor(
                            question.difficulty
                          )}`}
                        >
                          {question.difficulty}
                        </span>
                      </div>
                      <CardTitle className="text-base text-gray-900 dark:text-white text-left">
                        {question.question}
                      </CardTitle>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        {getChapterName(question.chapter)} • {getTopicName(question.chapter, question.topic)}
                      </p>
                    </div>
                    <div className="flex-shrink-0 text-gray-400">
                      {expandedId === question.id ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </div>
                </CardHeader>
              </button>

              {/* Expanded Content */}
              {expandedId === question.id && (
                <CardContent className="pt-0 border-t border-gray-200 dark:border-slate-700">
                  <div className="space-y-4 py-4">
                    {/* Answer */}
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Answer:</h4>
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                        {question.answer}
                      </p>
                    </div>

                    {/* Formula */}
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Formula/Concept:</h4>
                      <p className="text-blue-600 dark:text-blue-400 font-mono bg-blue-50 dark:bg-slate-700 p-3 rounded">
                        {question.formula}
                      </p>
                    </div>

                    {/* Detailed Analysis Link */}
                    <div>
                      <Link href={`/${year}/${question.id}`}>
                        <Button variant="outline" className="w-full">
                          View Detailed Analysis
                        </Button>
                      </Link>
                    </div>

                    {/* Repeated In */}
                    {question.repeatedIn.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                          Repeated In Other Years:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {question.repeatedIn.map((repeat) => (
                            <Link
                              key={`${repeat.year}-${repeat.questionId}`}
                              href={`/${repeat.year}/${repeat.questionId}`}
                            >
                              <Button variant="secondary" size="sm">
                                {repeat.year} - Q{repeat.questionId}
                              </Button>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Formulas Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle>All Formulas for {year}</CardTitle>
            </CardHeader>
            <CardContent>
              <Link href={`/formulas/${year}`}>
                <Button className="w-full">View All Formulas</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
