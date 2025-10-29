
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import EmailInputForm from './components/EmailInputForm';
import ClassificationResult from './components/ClassificationResult';
import { classifyEmail } from './services/geminiService';
import { type ClassificationResult as ClassificationResultType } from './types';

function App() {
  const [subject, setSubject] = useState<string>('');
  const [body, setBody] = useState<string>('');
  const [classificationResult, setClassificationResult] = useState<ClassificationResultType | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleClassify = useCallback(async () => {
    if (!subject.trim() && !body.trim()) {
      setError("Please enter a subject or body for the email.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setClassificationResult(null);

    try {
      const result = await classifyEmail(subject, body);
      setClassificationResult(result);
    } catch (err) {
      console.error(err);
      setError("Failed to classify the email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [subject, body]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Header />
        <main className="mt-8 bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-cyan-500/10 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <EmailInputForm
              subject={subject}
              setSubject={setSubject}
              body={body}
              setBody={setBody}
              onSubmit={handleClassify}
              isLoading={isLoading}
            />
            <ClassificationResult
              result={classificationResult}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </main>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Gemini API. This is a simulation of Naïve Bayes classification.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
