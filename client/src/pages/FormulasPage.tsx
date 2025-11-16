import { useEffect, useState } from "react";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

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

export default function FormulasPage() {
  const [match, params] = useRoute("/formulas/:year");
  const [data, setData] = useState<YearData | null>(null);
  const [syllabus, setSyllabus] = useState<Syllabus | null>(null);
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

  // Group formulas by chapter
  const formulasByChapter = data
    ? data.questions.reduce(
        (acc, question) => {
          const chapterId = question.chapter;
          if (!acc[chapterId]) {
            acc[chapterId] = [];
          }
          acc[chapterId].push(question);
          return acc;
        },
        {} as Record<string, Question[]>
      )
    : {};

  const chapters = syllabus?.chapters || [];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading formulas...</p>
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
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Formulas - {year}</h1>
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
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">All Formulas - {year}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            {data.questions.length} formulas from {chapters.length} chapters
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {chapters.map((chapter) => {
            const chapterFormulas = formulasByChapter[chapter.id] || [];
            if (chapterFormulas.length === 0) return null;

            return (
              <div key={chapter.id}>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                  {chapter.name}
                </h2>
                <div className="space-y-3">
                  {chapterFormulas.map((question) => (
                    <Card
                      key={question.id}
                      className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:shadow-md transition-shadow"
                    >
                      <CardContent className="p-6">
                        <div className="mb-3">
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            Q{question.questionNumber} • {getTopicName(chapter.id, question.topic)}
                          </p>
                          <p className="text-gray-900 dark:text-white text-sm font-medium">
                            {question.question.substring(0, 80)}...
                          </p>
                        </div>
                        <div className="bg-blue-50 dark:bg-slate-700 p-4 rounded border border-blue-200 dark:border-slate-600">
                          <p className="text-blue-900 dark:text-blue-200 font-mono text-sm">
                            {question.formula}
                          </p>
                        </div>
                        <div className="mt-3">
                          <Link href={`/${year}/${question.id}`}>
                            <Button variant="outline" size="sm" className="w-full">
                              View Full Question
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            );
          })}

          {Object.keys(formulasByChapter).length === 0 && (
            <Card className="bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
              <CardContent className="p-8 text-center">
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  No formulas available for {year}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
