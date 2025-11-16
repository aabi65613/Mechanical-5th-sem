import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { APP_TITLE } from "@/const";

const YEARS = [2021, 2022, 2023, 2024, 2025];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{APP_TITLE}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Previous Year Questions Analysis Platform</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Welcome Section */}
          <Card className="mb-12 bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700">
            <CardHeader>
              <CardTitle className="text-2xl">Welcome to PYQ Analysis</CardTitle>
              <CardDescription className="text-base">Select a year to explore questions, detailed analysis, and cross-year concept tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                This platform helps you understand exam patterns by showing:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
                <li>Year-wise question organization</li>
                <li>Detailed analysis with chapter and topic mapping</li>
                <li>Key formulas and concepts</li>
                <li>Cross-year concept repetition tracking</li>
                <li>Comprehensive formula reference</li>
              </ul>
            </CardContent>
          </Card>

          {/* Years Grid */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Select a Year</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {YEARS.map((year) => (
                <Link key={year} href={`/${year}`}>
                  <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-400">
                    <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                      <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">{year}</div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">View Questions</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Formulas Section */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Formula Reference</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {YEARS.map((year) => (
                <Link key={`formula-${year}`} href={`/formulas/${year}`}>
                  <Card className="h-full cursor-pointer hover:shadow-lg transition-shadow bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-700 hover:border-green-400 dark:hover:border-green-400">
                    <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                      <div className="text-2xl mb-2">📐</div>
                      <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Formulas {year}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
