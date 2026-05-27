import React, { useState, useEffect } from "react";
import { Sparkles, ArrowRight, BrainCircuit, HelpCircle, Layers, Check, AlertCircle, RefreshCw, Star, ArrowUpRight, Wifi, WifiOff } from "lucide-react";
import { Flashcard, QuizQuestion, ExplanationResponse } from "../types";
import { generateOfflineTopic } from "../utils/offlineStudyEngine";

// Prefilled popular educational topics for instant click-to-study
const SAMPLE_TOPICS = [
  { text: "Photosynthesis", icon: "🌱", desc: "How plants transform light into energy" },
  { text: "Binary Search Trees", icon: "🌲", desc: "Efficient algorithm complexity & nodes" },
  { text: "French Revolution", icon: "🏰", desc: "Liberty, equality, fraternity & social upheaval" },
];

export default function AIWorkspace() {
  const [topic, setTopic] = useState("");
  const [currentMode, setCurrentMode] = useState<"explain" | "flashcards" | "quiz">("explain");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // States for outputs
  const [explanation, setExplanation] = useState<ExplanationResponse | null>(null);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  
  // Offline-capabilities states
  const [offlineMode, setOfflineMode] = useState<boolean>(() => {
    return localStorage.getItem("hearth_offline_mode") === "true";
  });
  const [showOfflineFallbackButton, setShowOfflineFallbackButton] = useState(false);

  // Sync offline state persistent storage
  useEffect(() => {
    localStorage.setItem("hearth_offline_mode", offlineMode ? "true" : "false");
  }, [offlineMode]);

  // Flashcard focus states
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [flippedCardIds, setFlippedCardIds] = useState<Record<string, boolean>>({});
  const [masteredCards, setMasteredCards] = useState<Record<string, boolean>>({});

  // Quiz score calculator
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Quick select a sample
  const handleSelectSample = (sampleText: string) => {
    setTopic(sampleText);
    triggerGenerate(sampleText, currentMode, offlineMode);
  };

  const triggerGenerate = async (targetTopic: string, mode: typeof currentMode, useOffline: boolean) => {
    if (!targetTopic.trim()) return;
    setLoading(true);
    setError(null);
    setShowOfflineFallbackButton(false);

    // Reset local study states
    setFlippedCardIds({});
    setActiveCardIndex(0);
    setSelectedAnswers({});
    setQuizSubmitted(false);

    if (useOffline) {
      // High-craft simulated delay to let the UI experience breathe organically
      setTimeout(() => {
        try {
          const data = generateOfflineTopic(targetTopic, mode);
          if (mode === "explain") {
            setExplanation(data);
          } else if (mode === "flashcards") {
            setFlashcards(data);
          } else if (mode === "quiz") {
            setQuiz(data);
          }
        } catch (err: any) {
          console.error(err);
          setError("Failed to generate offline topic study materials.");
        } finally {
          setLoading(false);
        }
      }, 650);
      return;
    }

    try {
      const endpoint = `/api/study/${mode}`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: targetTopic }),
      });

      if (!response.ok) {
        throw new Error(`API returned unhealthy status code ${response.status}`);
      }

      const data = await response.json();

      if (mode === "explain") {
        setExplanation(data);
      } else if (mode === "flashcards") {
        setFlashcards(data);
      } else if (mode === "quiz") {
        setQuiz(data);
      }
    } catch (err: any) {
      console.error(err);
      setError(
        "Unable to reach our digital servers. This typically happens when you are offline or if your GEMINI_API_KEY is not configured in your Secrets panel under the Settings menu."
      );
      setShowOfflineFallbackButton(true);
    } finally {
      if (!useOffline) {
        setLoading(false);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerGenerate(topic, currentMode, offlineMode);
  };

  // Change mode trigger automatically if there is already a topic loaded
  const handleModeChange = (newMode: typeof currentMode) => {
    setCurrentMode(newMode);
    if (topic.trim()) {
      triggerGenerate(topic, newMode, offlineMode);
    }
  };

  const handleToggleOfflineMode = (enabled: boolean) => {
    setOfflineMode(enabled);
    if (topic.trim()) {
      // Regenerate with the updated online/offline schema immediately for fluid UX
      triggerGenerate(topic, currentMode, enabled);
    }
  };


  // Flashcards helpers
  const toggleFlip = (id: string) => {
    setFlippedCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const markMastered = (id: string, mastered: boolean) => {
    setMasteredCards((prev) => ({ ...prev, [id]: mastered }));
  };

  const totalMastered = Object.values(masteredCards).filter(Boolean).length;

  // Quiz helper
  const handleSelectOption = (qIndex: number, optionIndex: number) => {
    if (quizSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qIndex]: optionIndex }));
  };

  const getQuizScore = () => {
    let score = 0;
    quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) score++;
    });
    return score;
  };

  return (
    <div className="bg-white rounded-[32px] border border-brand-border p-8 shadow-sm flex flex-col h-full min-h-[500px]">
      
      {/* Top Controller Segment */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-brand-border pb-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#8C887D] font-mono font-bold">Cognitive Engines</span>
            <h1 className="text-2xl font-serif text-brand-charcoal tracking-tight flex items-center gap-2 mt-0.5">
              <BrainCircuit className="w-6 h-6 text-brand-sage animate-pulse" />
              AI Study Studio
            </h1>
          </div>
          
          {/* Connection Status Indicator & Toggle Switch */}
          <div className="flex items-center gap-3.5 bg-brand-cream border border-brand-border px-3.5 py-1.5 rounded-2xl self-start">
            {offlineMode ? (
              <WifiOff className="w-4 h-4 text-brand-muted" />
            ) : (
              <Wifi className="w-4 h-4 text-brand-sage animate-pulse" />
            )}
            <div className="text-left">
              <span className="text-[8px] font-mono uppercase tracking-wider text-brand-muted block font-extrabold leading-none">Hearth Link</span>
              <button
                type="button"
                onClick={() => handleToggleOfflineMode(!offlineMode)}
                className="text-xs font-bold text-brand-charcoal hover:text-brand-sage flex items-center gap-0.5 transition cursor-pointer mt-0.5"
                id="toggle_online_offline"
                title="Click to toggle between live Gemini API and offline local cognitive compilation"
              >
                {offlineMode ? (
                  <span className="text-brand-muted-light font-sans text-[11px]">Local (Offline)</span>
                ) : (
                  <span className="text-brand-sage font-sans text-[11px]">Cloud (Online)</span>
                )}
                <span className="text-[8px] font-mono text-[#8C887D] ml-1"> [Switch]</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex bg-brand-sand/50 border border-brand-border p-1 rounded-[16px] self-start md:self-auto">
          <button
            onClick={() => handleModeChange("explain")}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition duration-200 cursor-pointer flex items-center gap-1.5 ${
              currentMode === "explain"
                ? "bg-white text-brand-charcoal shadow-sm border border-brand-border"
                : "text-brand-muted hover:text-brand-charcoal"
            }`}
            id="tab_explain"
          >
            <BrainCircuit className="w-3.5 h-3.5" />
            Study Guide
          </button>
          <button
            onClick={() => handleModeChange("flashcards")}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition duration-200 cursor-pointer flex items-center gap-1.5 ${
              currentMode === "flashcards"
                ? "bg-white text-brand-charcoal shadow-sm border border-brand-border"
                : "text-brand-muted hover:text-brand-charcoal"
            }`}
            id="tab_flashcards"
          >
            <Layers className="w-3.5 h-3.5" />
            Active Cards
          </button>
          <button
            onClick={() => handleModeChange("quiz")}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition duration-200 cursor-pointer flex items-center gap-1.5 ${
              currentMode === "quiz"
                ? "bg-white text-brand-charcoal shadow-sm border border-brand-border"
                : "text-brand-muted hover:text-brand-charcoal"
            }`}
            id="tab_quiz"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Smart Quiz
          </button>
        </div>
      </div>

      {/* Main Topic Query Form */}
      <form onSubmit={handleSubmit} className="mb-6 flex gap-3" id="ai_topic_form">
        <div className="relative flex-1">
          <input
            type="text"
            required
            placeholder={`Enter any topic... (e.g. "Photosynthesis", "Binary Search Trees", "The French Revolution")`}
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full px-5 py-3.5 bg-brand-cream border border-brand-border focus:border-brand-muted-light focus:bg-white rounded-xl text-sm placeholder-brand-muted focus:outline-none transition duration-200 text-brand-charcoal"
            id="input_ai_topic"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3.5 bg-brand-sage text-white rounded-xl text-xs font-semibold flex items-center gap-2 hover:bg-brand-sage-dark transition active:scale-95 duration-200 cursor-pointer disabled:opacity-50"
          id="btn_ai_generate"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-[#F9F7F2] animate-pulse" />
              <span>Study</span>
            </>
          )}
        </button>
      </form>

      {/* Error Output Boundary */}
      {error && (
        <div className="bg-rose-50/60 border border-rose-100 p-5 rounded-xl text-rose-800 text-xs flex flex-col sm:flex-row gap-3 items-start justify-between mb-6 animate-fade-in animate-duration-300" id="ai_error_panel">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-rose-500" />
            <div>
              <p className="font-semibold text-rose-900">Education Studio Service Notice</p>
              <p className="mt-1 leading-relaxed">{error}</p>
            </div>
          </div>
          {showOfflineFallbackButton && (
            <button
              type="button"
              onClick={() => handleToggleOfflineMode(true)}
              className="mt-2.5 sm:mt-0 px-4 py-2 bg-brand-sage hover:bg-brand-sage-dark text-[#F9F7F2] rounded-xl text-[11px] font-bold uppercase tracking-wider transition cursor-pointer flex-shrink-0 flex items-center gap-1.5 shadow-sm active:scale-95"
              id="btn_enable_offline_fallback"
            >
              <WifiOff className="w-3.5 h-3.5" />
              Activate Offline Mode
            </button>
          )}
        </div>
      )}

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col justify-center">
        {loading ? (
          /* High Craft Skeleton Loading state */
          <div className="flex flex-col items-center justify-center py-20 text-center animate-pulse space-y-4">
            <div className="p-4 bg-brand-cream border border-brand-border rounded-full text-brand-sage">
              <Sparkles className="w-8 h-8 animate-spin" />
            </div>
            <div>
              <p className="text-sm font-medium text-brand-charcoal">
                {offlineMode ? "Local cognitive engine is compiling..." : "Gemini is structuring your syllabus..."}
              </p>
              <p className="text-xs text-brand-muted font-mono mt-1">
                {offlineMode ? "Synthesizing offline dataset • Customizing active recall cards • Shaping tests" : "Sorting concepts • Generating recall cards • Simulating quizzes"}
              </p>
            </div>
            <div className="w-48 h-1.5 bg-brand-sand rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-brand-sage to-brand-stone rounded-full w-2/3 animate-ping-once" />
            </div>
          </div>
        ) : !topic.trim() && !explanation && flashcards.length === 0 && quiz.length === 0 ? (
          /* Blank state: Quick start samples */
          <div className="py-12 flex flex-col items-center text-center">
            <span className="text-3xl text-brand-sage mb-3 animate-bounce">📚</span>
            <h3 className="text-lg font-serif text-brand-charcoal">What are we researching today?</h3>
            <p className="text-xs text-brand-muted max-w-sm mt-1.5 mb-8 leading-relaxed font-serif italic">
              Enter any concept above or choose from one of the custom-crafted, curriculum-guided concepts below to test immediately. Works 100% offline with our client cognitive engine!
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl">
              {SAMPLE_TOPICS.map((sample) => (
                <button
                  key={sample.text}
                  type="button"
                  onClick={() => handleSelectSample(sample.text)}
                  className="flex flex-col items-start p-5 bg-brand-cream hover:bg-white border border-brand-border hover:border-brand-muted-light hover:shadow-md text-left rounded-[20px] transition duration-250 cursor-pointer group"
                >
                  <span className="text-2xl mb-3">{sample.icon}</span>
                  <h4 className="text-sm font-semibold text-brand-charcoal flex items-center gap-1 group-hover:text-brand-sage transition font-serif italic">
                    {sample.text}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition" />
                  </h4>
                  <p className="text-[11px] text-brand-muted-light mt-1.5 leading-normal font-sans">{sample.desc}</p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Output Viewports */
          <div className="space-y-4">
            
            {/* Viewport 1: Explain Concept */}
            {currentMode === "explain" && explanation && (
              <div className="space-y-6 animate-fade-in" id="explain_viewport">
                {/* Visual Overview Card */}
                <div className="bg-brand-sand/30 border border-brand-border rounded-[24px] p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-stone/30 rounded-full blur-2xl pointer-events-none" />
                  <span className="text-[10px] font-mono font-bold text-brand-sage tracking-widest uppercase block mb-1">Concept Synopsis</span>
                  <h3 className="text-xl font-serif font-semibold text-brand-charcoal leading-normal">{topic}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed mt-3 bg-white border border-brand-border p-5 rounded-xl shadow-sm font-sans">
                    {explanation.summary}
                  </p>
                </div>

                {/* Grid of details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Key Lessons Takeaways */}
                  <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
                    <h4 className="text-xs font-mono font-bold text-brand-muted-light tracking-wider uppercase flex items-center gap-1.5 mb-4">
                      <Star className="w-3.5 h-3.5 text-[#5A5A40] fill-[#5A5A40]" />
                      Key Takeaways
                    </h4>
                    <ul className="space-y-3 font-sans">
                      {explanation.keyPoints.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5 text-xs text-brand-muted leading-relaxed">
                          <Check className="w-4 h-4 text-brand-sage stroke-[3] mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Applied Analogy */}
                  <div className="bg-white border border-brand-border rounded-[20px] p-6 shadow-sm">
                    <h4 className="text-xs font-mono font-bold text-brand-muted-light tracking-wider uppercase flex items-center gap-1.5 mb-3">
                      💡 Intuitive Analogy
                    </h4>
                    <p className="text-xs text-brand-muted leading-relaxed italic border-l-2 border-brand-sage pl-3 font-serif">
                      "{explanation.analogy}"
                    </p>
                    <div className="mt-4 pt-3 border-t border-brand-border font-sans">
                      <span className="text-[10px] font-mono text-brand-muted-light block mb-1 uppercase tracking-widest font-bold">Modern Application</span>
                      <p className="text-xs text-brand-muted leading-relaxed font-sans">
                        {explanation.realWorldApp}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Viewport 2: Active Recall Flashcards */}
            {currentMode === "flashcards" && flashcards.length > 0 && (
              <div className="space-y-6 animate-fade-in" id="flashcards_viewport">
                
                {/* Score Tracker Bar */}
                <div className="flex items-center justify-between bg-brand-sand/50 border border-brand-border px-6 py-4 rounded-xl">
                  <div>
                    <h4 className="text-xs font-semibold text-brand-charcoal">Recall Progress</h4>
                    <p className="text-[10px] text-brand-muted mt-0.5 font-mono">Mastered cards are kept in memory storage</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold bg-brand-stone border border-brand-border text-brand-sage px-2.5 py-1 rounded-lg">
                      {totalMastered} / {flashcards.length} Mastered
                    </span>
                  </div>
                </div>

                {/* Tactile Flashcard Interface */}
                <div className="flex flex-col items-center">
                  <div className="w-full max-w-md h-64 relative [perspective:1000px] group">
                    {/* Flippable frame */}
                    <div
                      onClick={() => toggleFlip(flashcards[activeCardIndex].id)}
                      className={`w-full h-full duration-500 [transform-style:preserve-3d] relative cursor-pointer ${
                        flippedCardIds[flashcards[activeCardIndex].id] ? "[transform:rotateY(180deg)]" : ""
                      }`}
                    >
                      {/* FRONT CARD SIDE */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-white to-brand-cream border-2 border-brand-border rounded-[24px] p-8 flex flex-col justify-between shadow-md [backface-visibility:hidden]">
                        <div className="flex justify-between items-center text-brand-muted-light text-xs font-mono font-bold">
                          <span>Recall Card #{activeCardIndex + 1} of {flashcards.length}</span>
                          <span className="bg-brand-sand border border-brand-border text-brand-sage px-2 py-0.5 rounded-md text-[9px] uppercase tracking-wider font-bold">Front</span>
                        </div>
                        <div className="text-center py-4">
                          <p className="text-base font-medium font-serif italic text-brand-charcoal leading-relaxed">
                            {flashcards[activeCardIndex].front}
                          </p>
                        </div>
                        <div className="text-center text-[10px] text-brand-muted-light font-mono uppercase tracking-widest animate-pulse font-bold">
                          Click / Tap to Reveal Answer
                        </div>
                      </div>

                      {/* BACK CARD SIDE */}
                      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-brand-sage to-brand-sage-dark text-white rounded-[24px] p-8 flex flex-col justify-between shadow-xl [backface-visibility:hidden] [transform:rotateY(180deg)] border-2 border-brand-sage-dark">
                        <div className="flex justify-between items-center text-brand-stone text-xs font-mono">
                          <span>Study Answer Key</span>
                          <span className="bg-brand-sage-dark/80 text-brand-cream px-2 py-0.5 rounded-md text-[9px] uppercase tracking-wider font-bold">Back</span>
                        </div>
                        <div className="text-center py-4">
                          <p className="text-sm font-sans text-[#F9F7F2] leading-relaxed">
                            {flashcards[activeCardIndex].back}
                          </p>
                        </div>
                        <div className="flex justify-center gap-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              markMastered(flashcards[activeCardIndex].id, true);
                            }}
                            className={`px-4 py-1.5 border rounded-xl text-xs font-semibold cursor-pointer transition ${
                              masteredCards[flashcards[activeCardIndex].id]
                                ? "bg-white text-brand-sage border-white font-bold"
                                : "border-brand-stone/40 hover:bg-[#4A4A35]"
                            }`}
                          >
                            ✓ Mastered
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              markMastered(flashcards[activeCardIndex].id, false);
                            }}
                            className="px-4 py-1.5 border border-brand-stone/45 hover:bg-[#4A4A35] rounded-xl text-xs font-semibold text-brand-stone cursor-pointer transition"
                          >
                            Review Again
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Carousel Pager Controls */}
                  <div className="flex items-center gap-4 mt-6">
                    <button
                      type="button"
                      disabled={activeCardIndex === 0}
                      onClick={() => {
                        setActiveCardIndex((p) => p - 1);
                        setFlippedCardIds({});
                      }}
                      className="px-4 py-2 border border-brand-border hover:bg-brand-sand rounded-xl text-xs font-semibold text-brand-muted cursor-pointer disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="text-xs text-brand-muted font-mono font-bold">
                      {activeCardIndex + 1} / {flashcards.length}
                    </span>
                    <button
                      type="button"
                      disabled={activeCardIndex === flashcards.length - 1}
                      onClick={() => {
                        setActiveCardIndex((p) => p + 1);
                        setFlippedCardIds({});
                      }}
                      className="px-4 py-2 border border-brand-border hover:bg-brand-sand rounded-xl text-xs font-semibold text-brand-muted cursor-pointer disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Viewport 3: Interactive Evaluation Quizzing */}
            {currentMode === "quiz" && quiz.length > 0 && (
              <div className="space-y-6 animate-fade-in" id="quiz_viewport">
                
                {/* Active Questions Container */}
                <div className="space-y-6">
                  {quiz.map((q, idx) => (
                    <div
                      key={idx}
                      className="bg-white border border-brand-border rounded-[24px] p-6 shadow-sm space-y-4"
                    >
                      <div className="flex items-start gap-4">
                        <span className="w-6 h-6 rounded-full bg-brand-sand border border-brand-border text-xs text-brand-charcoal font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <h4 className="text-sm font-medium font-serif text-brand-charcoal leading-relaxed">
                          {q.question}
                        </h4>
                      </div>

                      {/* Options Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-10 font-sans">
                        {q.options.map((opt, oIdx) => {
                          const isSelected = selectedAnswers[idx] === oIdx;
                          const showCorrectness = quizSubmitted;
                          const isCorrect = q.correctIndex === oIdx;

                          let optionBtnClass = "border-brand-border bg-brand-cream/30 text-brand-muted hover:bg-brand-cream hover:border-brand-muted-light";
                          if (isSelected && !showCorrectness) {
                            optionBtnClass = "border-brand-sage bg-brand-sand text-brand-charcoal font-semibold";
                          } else if (showCorrectness) {
                            if (isCorrect) {
                              optionBtnClass = "border-brand-sage bg-brand-sand text-brand-sage font-bold";
                            } else if (isSelected) {
                              optionBtnClass = "border-rose-300 bg-rose-50/50 text-rose-800";
                            } else {
                              optionBtnClass = "border-brand-border opacity-50";
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleSelectOption(idx, oIdx)}
                              className={`w-full text-left p-4 rounded-xl border text-xs font-medium transition cursor-pointer flex items-center justify-between ${optionBtnClass}`}
                            >
                              <span>{opt}</span>
                              {showCorrectness && isCorrect && (
                                <span className="text-[9px] uppercase font-bold bg-[#5A5A40] text-[#F9F7F2] px-1.5 py-0.5 rounded">Correct</span>
                              )}
                              {showCorrectness && isSelected && !isCorrect && (
                                <span className="text-[9px] uppercase font-bold bg-rose-600 text-white px-1.5 py-0.5 rounded">Incorrect</span>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      {/* Action response prompt helper after submission */}
                      {quizSubmitted && (
                        <div className="bg-brand-cream border border-brand-border p-4 rounded-xl ml-10 text-xs leading-relaxed text-brand-muted font-sans">
                          <span className="font-semibold text-brand-charcoal flex items-center gap-1 mb-1 font-serif italic text-sm">
                            {selectedAnswers[idx] === q.correctIndex ? (
                              <label className="text-brand-sage">✓ Correct Choice Explanation</label>
                            ) : (
                              <label className="text-rose-700">✗ Challenge Explanation</label>
                            )}
                          </span>
                          <p>{q.explanation}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Submit Quiz actions bar */}
                <div className="flex items-center justify-between border-t border-brand-border pt-6 font-sans">
                  {!quizSubmitted ? (
                    <>
                      <p className="text-xs text-brand-muted font-mono font-bold">Select choices for all 3 questions to submit</p>
                      <button
                        type="button"
                        onClick={() => setQuizSubmitted(true)}
                        disabled={Object.keys(selectedAnswers).length < quiz.length}
                        className="px-6 py-3 bg-brand-sage hover:bg-brand-sage-dark text-white rounded-xl text-xs font-semibold cursor-pointer select-none disabled:opacity-40 transition"
                        id="btn_submit_quiz"
                      >
                        Submit Quiz
                      </button>
                    </>
                  ) : (
                    <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 bg-brand-sand/50 border border-brand-border px-6 py-4 rounded-xl">
                      <div>
                        <h4 className="text-sm font-semibold text-brand-charcoal font-serif">
                          Evaluation Score: <span className="font-bold text-brand-sage text-base">{getQuizScore()} / {quiz.length}</span> (
                          {Math.round((getQuizScore() / quiz.length) * 100)}%)
                        </h4>
                        <p className="text-xs text-brand-muted mt-1">
                          {getQuizScore() === quiz.length
                            ? "Splendid work! Complete comprehension of the syllabus."
                            : "Keep researching! Concept drills and recall flashcards reinforce lessons."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => triggerGenerate(topic, "quiz", offlineMode)}
                        className="px-5 py-2.5 bg-white border border-brand-border text-brand-sage hover:bg-brand-cream shadow-sm rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-1.5 transition active:scale-95 duration-250 font-sans"
                        id="btn_quiz_retry"
                      >
                        <RefreshCw className="w-4 h-4" />
                        <span>Reset & Retry Quiz</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
