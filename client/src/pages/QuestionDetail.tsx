import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from "lucide-react";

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

export default function QuestionDetail() {
  const [match, params] = useRoute("/:year/:qid");
  const [yearData, setYearData] = useState<YearData | null>(null);
  const [syllabus, setSyllabus] = useState<Syllabus | null>(null);
  const [allYearsData, setAllYearsData] = useState<Record<number, YearData>>({});
  const [loading, setLoading] = useState(true);

  const year = params?.year ? parseInt(params.year) : null;
  const qid = params?.qid;

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const syllabusRes = await fetch(`/data/syllabus.json`);
        const syllabusData = await syllabusRes.json();
        setSyllabus(syllabusData);

        const yearRes = await fetch(`/data/${year}.json`);
        const yearDataContent = await yearRes.json();
        setYearData(yearDataContent);

        // Load all years for cross-year tracking
        const years = [2021, 2022, 2023, 2024, 2025];
        const allData: Record<number, YearData> = {};
        for (const y of years) {
          const res = await fetch(`/data/${y}.json`);
          const data = await res.json();
          allData[y] = data;
        }
        setAllYearsData(allData);
      } catch (error) {
        console.error("Error loading data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (year && qid) {
      loadData();
    }
  }, [year, qid]);

  const question = yearData?.questions.find((q) => q.id === qid);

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

  // Find all questions with the same concept across all years
  const relatedQuestions = question
    ? Object.entries(allYearsData)
        .flatMap(([y, data]) =>
          data.questions
            .filter(
              (q) =>
                q.chapter === question.chapter &&
                q.topic === question.topic &&
                !(parseInt(y) === year && q.id === qid)
            )
            .map((q) => ({ ...q, year: parseInt(y) }))
        )
        .sort((a, b) => a.year - b.year)
    : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading question details...</p>
        </div>
      </div>
    );
  }

  if (!question) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
        <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
          <div className="container mx-auto px-4 py-6">
            <Link href={`/${year}`}>
              <Button variant="ghost" className="mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to {year}
              </Button>
            </Link>
          </div>
        </header>
        <main className="container mx-auto px-4 py-12">
          <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <CardContent className="p-8 text-center">
              <p className="text-gray-600 dark:text-gray-400 text-lg">Question not found</p>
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
          <Link href={`/${year}`}>
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to {year}
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Question {question.questionNumber} - {year}
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Question Card */}
          <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Question</CardTitle>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded ${getDifficultyColor(
                    question.difficulty
                  )}`}
                >
                  {question.difficulty}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-900 dark:text-white text-lg whitespace-pre-wrap">
                {question.question}
              </p>
            </CardContent>
          </Card>

          {/* Classification Card */}
          <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle>Classification</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Chapter</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {getChapterName(question.chapter)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Topic</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {getTopicName(question.chapter, question.topic)}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Answer Card */}
          <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle>Answer & Solution</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-900 dark:text-white whitespace-pre-wrap">
                {question.answer}
              </p>
            </CardContent>
          </Card>

          {/* Formula Card */}
          <Card className="bg-blue-50 dark:bg-slate-700 border-blue-200 dark:border-slate-600">
            <CardHeader>
              <CardTitle className="text-blue-900 dark:text-blue-300">Key Formula/Concept</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-blue-900 dark:text-blue-200 font-mono text-lg bg-white dark:bg-slate-800 p-4 rounded border border-blue-200 dark:border-slate-600">
                {question.formula}
              </p>
            </CardContent>
          </Card>

          {/* Cross-Year Tracking */}
          {relatedQuestions.length > 0 && (
            <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle>Same Concept in Other Years</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                  This concept ({getTopicName(question.chapter, question.topic)}) appeared in {relatedQuestions.length} other year(s)
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {relatedQuestions.map((q) => (
                    <Link key={`${q.year}-${q.id}`} href={`/${q.year}/${q.id}`}>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow bg-gray-50 dark:bg-slate-700 border-gray-200 dark:border-slate-600">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                                {q.year} - Question {q.questionNumber}
                              </p>
                              <p className="text-gray-900 dark:text-white">
                                {q.question.substring(0, 100)}...
                              </p>
                            </div>
                            <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0 ml-2" />
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Direct Repeats */}
          {question.repeatedIn.length > 0 && (
            <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
              <CardHeader>
                <CardTitle>Directly Repeated In</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {question.repeatedIn.map((repeat) => (
                    <Link
                      key={`${repeat.year}-${repeat.questionId}`}
                      href={`/${repeat.year}/${repeat.questionId}`}
                    >
                      <Button variant="secondary">
                        {repeat.year} - Q{repeat.questionId}
                      </Button>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
