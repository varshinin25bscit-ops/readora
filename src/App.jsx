import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  Headphones,
  Moon,
  NotebookPen,
  Sparkles,
  Sun,
  Trophy,
  Volume2,
} from 'lucide-react';
import { PASSAGES } from './data/passages';

const STORAGE_KEY = 'readora_progress_v1';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('readora_theme') || 'light');
  const [view, setView] = useState('landing');
  const [selectedId, setSelectedId] = useState(null);
  const [category, setCategory] = useState('All');
  const [fontSize, setFontSize] = useState(18);
  const [activeTab, setActiveTab] = useState('quiz');
  const [activeVocabWord, setActiveVocabWord] = useState(null);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { xp: 0, completed: {}, notes: {} };
    } catch {
      return { xp: 0, completed: {}, notes: {} };
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('readora_theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const categories = ['All', ...new Set(PASSAGES.map((p) => p.category))];
  const filteredPassages = useMemo(
    () => (category === 'All' ? PASSAGES : PASSAGES.filter((p) => p.category === category)),
    [category]
  );

  const activePassage = PASSAGES.find((p) => p.id === selectedId) || null;
  const completedCount = Object.keys(progress.completed).length;

  const openPassage = (id) => {
    setSelectedId(id);
    setQuizIndex(0);
    setSelectedOption(null);
    setActiveTab('quiz');
    setActiveVocabWord(null);
  };

  const handleAnswer = (optionIdx) => {
    if (selectedOption !== null || !activePassage) return;
    setSelectedOption(optionIdx);
    const currentQ = activePassage.questions[quizIndex];
    const isCorrect = optionIdx === currentQ.correctIndex;
    if (isCorrect) {
      setProgress((prev) => ({
        ...prev,
        xp: prev.xp + 25,
      }));
    }
  };

  const handleNextQuestion = () => {
    if (!activePassage) return;
    if (quizIndex + 1 < activePassage.questions.length) {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setProgress((prev) => ({
        ...prev,
        xp: prev.completed[activePassage.id] ? prev.xp : prev.xp + 50,
        completed: { ...prev.completed, [activePassage.id]: true },
      }));
      setQuizIndex(0);
      setSelectedOption(null);
    }
  };

  const handleNoteChange = (text) => {
    if (!activePassage) return;
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [activePassage.id]: text },
    }));
  };

  const speakPassage = () => {
    if (!activePassage || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(activePassage.paragraphs.join(' '));
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  };

  const renderParagraphWithVocab = (text, vocabulary) => {
    const words = vocabulary.map((v) => v.word);
    const regex = new RegExp(`\\b(${words.join('|')})\\b`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, idx) => {
      const match = vocabulary.find((v) => v.word.toLowerCase() === part.toLowerCase());
      if (!match) return <span key={idx}>{part}</span>;
      return (
        <button
          key={idx}
          type="button"
          className="vocab-highlight"
          onClick={() => {
            setActiveTab('vocab');
            setActiveVocabWord(match.word);
          }}
        >
          {part}
        </button>
      );
    });
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button
            type="button"
            className="brand"
            onClick={() => {
              setSelectedId(null);
              setView('landing');
            }}
          >
            <span className="brand-badge">
              <BookOpen size={20} />
            </span>
            <span>Readora</span>
          </button>

          <div className="topbar-actions">
            <span className="stat-pill" title="Total Experience Points">
              <Sparkles size={15} color="#4f46e5" />
              {progress.xp} XP
            </span>
            <span className="stat-pill" title="Completed Passages">
              <Flame size={15} color="#f59e0b" />
              {completedCount}/{PASSAGES.length} Read
            </span>
            <button
              type="button"
              className="icon-btn"
              aria-label="Toggle theme"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="main-content">
        {!activePassage && view === 'landing' ? (
          <>
            <section className="landing-hero">
              <div>
                <span className="landing-eyebrow">
                  <Sparkles size={14} /> Interactive Reading &amp; Comprehension
                </span>
                <h1 className="landing-title">
                  Turn Every Reading Session into Lasting Mastery.
                </h1>
                <p className="landing-subtitle">
                  Readora pairs curated, engaging passages with instant contextual vocabulary,
                  active-recall quizzes, and personal study notes—built for deeper understanding.
                </p>
                <div className="landing-cta-row">
                  <button
                    type="button"
                    className="btn-primary btn-lg"
                    onClick={() => setView('library')}
                  >
                    Get Started <ArrowRight size={18} />
                  </button>
                  <a href="#features" className="btn-secondary btn-lg" style={{ textDecoration: 'none' }}>
                    Explore Features
                  </a>
                </div>
              </div>

              <div className="hero-preview-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span className="badge">Science · Intermediate</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>4 min read</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem' }}>
                  The Living Light of the Abyss
                </h3>
                <p className="reading-prose" style={{ fontSize: '0.96rem', color: 'var(--text-muted)', marginBottom: '1.1rem' }}>
                  Below two hundred meters, sunlight fades into a{' '}
                  <span className="vocab-highlight">perpetual</span> twilight, and roughly
                  three-quarters of marine creatures produce their own light...
                </p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.85rem', borderTop: '1px solid var(--border)', fontSize: '0.85rem', fontWeight: 600 }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--success)' }}>
                    <CheckCircle2 size={16} /> +75 XP per passage
                  </span>
                  <span style={{ color: 'var(--primary)' }}>3 Comprehension Questions</span>
                </div>
              </div>
            </section>

            <section id="overview" className="landing-section">
              <div className="section-header">
                <h2>How Readora Works</h2>
                <p>
                  A simple, science-backed workflow designed to replace passive skimming with
                  active comprehension.
                </p>
              </div>
              <div className="overview-grid">
                <div className="overview-step">
                  <div className="step-num">1</div>
                  <h3 style={{ marginBottom: '0.4rem' }}>Read with Focus</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Choose a curated passage, customize your font size and theme, or listen with
                    built-in text-to-speech.
                  </p>
                </div>
                <div className="overview-step">
                  <div className="step-num">2</div>
                  <h3 style={{ marginBottom: '0.4rem' }}>Tap to Master Vocabulary</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Click any highlighted term in the text to view its definition, part of speech,
                    and real-world context.
                  </p>
                </div>
                <div className="overview-step">
                  <div className="step-num">3</div>
                  <h3 style={{ marginBottom: '0.4rem' }}>Recall &amp; Earn XP</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Test your understanding with instant-feedback quizzes and summarize key ideas
                    in your personal notes.
                  </p>
                </div>
              </div>
            </section>

            <section id="features" className="landing-section">
              <div className="section-header">
                <h2>Key Features</h2>
                <p>Everything you need to read faster, understand deeper, and remember longer.</p>
              </div>
              <div className="features-grid">
                <div className="feature-card">
                  <div className="feature-icon">
                    <Brain size={22} />
                  </div>
                  <h3 style={{ marginBottom: '0.4rem' }}>Active-Recall Quizzes</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Immediate explanations for every answer reinforce comprehension and reward XP.
                  </p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <BookOpen size={22} />
                  </div>
                  <h3 style={{ marginBottom: '0.4rem' }}>Contextual Vocabulary</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Interactive inline word highlights let you learn new terms without leaving the
                    passage.
                  </p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <Headphones size={22} />
                  </div>
                  <h3 style={{ marginBottom: '0.4rem' }}>Audio &amp; Accessibility</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Listen to passages aloud, adjust typography size, and switch between Light and
                    Dark modes.
                  </p>
                </div>
                <div className="feature-card">
                  <div className="feature-icon">
                    <NotebookPen size={22} />
                  </div>
                  <h3 style={{ marginBottom: '0.4rem' }}>Personal Study Notes</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                    Jot down summaries and key takeaways for every passage, saved automatically.
                  </p>
                </div>
              </div>

              <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                <button
                  type="button"
                  className="btn-primary btn-lg"
                  onClick={() => setView('library')}
                >
                  Get Started Now <ArrowRight size={18} />
                </button>
              </div>
            </section>
          </>
        ) : !activePassage ? (
          <>
            <section className="hero">
              <div>
                <h1>Read Deeper. Remember Longer.</h1>
                <p>
                  Interactive reading comprehension with contextual vocabulary, active-recall
                  quizzes, and personal study notes.
                </p>
              </div>
              <div style={{ minWidth: 220 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600 }}>
                  <span>Library Mastery</span>
                  <span>{Math.round((completedCount / PASSAGES.length) * 100)}%</span>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${(completedCount / PASSAGES.length) * 100}%` }}
                  />
                </div>
              </div>
            </section>

            <div className="filter-row">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <section className="passage-grid">
              {filteredPassages.map((passage) => {
                const isDone = Boolean(progress.completed[passage.id]);
                return (
                  <article key={passage.id} className="passage-card">
                    <div>
                      <div className="card-meta">
                        <span className="badge">{passage.category}</span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {passage.level} · {passage.readTime}
                        </span>
                      </div>
                      <h2 className="card-title">{passage.title}</h2>
                      <p className="card-summary">{passage.summary}</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => openPassage(passage.id)}
                      >
                        {isDone ? 'Review Passage' : 'Start Reading'}
                      </button>
                      {isDone && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--success)', fontSize: '0.85rem', fontWeight: 600 }}>
                          <CheckCircle2 size={16} /> Completed
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        ) : (
          <>
            <div style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  window.speechSynthesis?.cancel();
                  setSelectedId(null);
                }}
              >
                <ArrowLeft size={16} /> Back to Library
              </button>

              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button type="button" className="btn-secondary" onClick={speakPassage} title="Listen to passage">
                  <Volume2 size={16} /> Listen
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setFontSize((s) => Math.max(14, s - 2))}
                >
                  A-
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setFontSize((s) => Math.min(24, s + 2))}
                >
                  A+
                </button>
              </div>
            </div>

            <div className="reader-layout">
              <article className="reader-card">
                <div className="reader-controls">
                  <div>
                    <span className="badge">{activePassage.category}</span>
                    <h1 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', marginTop: '0.5rem' }}>
                      {activePassage.title}
                    </h1>
                  </div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>
                    {activePassage.level} · {activePassage.readTime}
                  </span>
                </div>

                <div className="reading-prose" style={{ fontSize: `${fontSize}px` }}>
                  {activePassage.paragraphs.map((para, i) => (
                    <p key={i}>{renderParagraphWithVocab(para, activePassage.vocabulary)}</p>
                  ))}
                </div>
              </article>

              <aside className="side-panel">
                <div className="tab-bar">
                  <button
                    type="button"
                    className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
                    onClick={() => setActiveTab('quiz')}
                  >
                    Quiz
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${activeTab === 'vocab' ? 'active' : ''}`}
                    onClick={() => setActiveTab('vocab')}
                  >
                    Vocab ({activePassage.vocabulary.length})
                  </button>
                  <button
                    type="button"
                    className={`tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
                    onClick={() => setActiveTab('notes')}
                  >
                    Notes
                  </button>
                </div>

                {activeTab === 'quiz' && (
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.6rem' }}>
                      <span>
                        Question {quizIndex + 1} of {activePassage.questions.length}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Trophy size={14} color="#f59e0b" /> +25 XP
                      </span>
                    </div>

                    <h3 style={{ fontSize: '1.02rem', marginBottom: '0.9rem' }}>
                      {activePassage.questions[quizIndex].question}
                    </h3>

                    {activePassage.questions[quizIndex].options.map((opt, idx) => {
                      const isSelected = selectedOption === idx;
                      const isCorrect = idx === activePassage.questions[quizIndex].correctIndex;
                      let stateClass = '';
                      if (selectedOption !== null) {
                        if (isCorrect) stateClass = 'correct';
                        else if (isSelected) stateClass = 'wrong';
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={selectedOption !== null}
                          className={`quiz-option ${stateClass}`}
                          onClick={() => handleAnswer(idx)}
                        >
                          {opt}
                        </button>
                      );
                    })}

                    {selectedOption !== null && (
                      <div style={{ marginTop: '0.85rem', padding: '0.85rem', borderRadius: 10, background: 'var(--surface-muted)', fontSize: '0.88rem' }}>
                        <p style={{ marginBottom: '0.75rem' }}>
                          {activePassage.questions[quizIndex].explanation}
                        </p>
                        <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={handleNextQuestion}>
                          {quizIndex + 1 < activePassage.questions.length ? 'Next Question' : 'Complete Passage (+50 XP)'}
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'vocab' && (
                  <div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                      Click any highlighted word in the text or review key terms below.
                    </p>
                    {activePassage.vocabulary.map((item) => (
                      <div
                        key={item.word}
                        className="vocab-card"
                        style={{
                          borderColor:
                            activeVocabWord?.toLowerCase() === item.word.toLowerCase()
                              ? 'var(--primary)'
                              : undefined,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                          <strong>{item.word}</strong>
                          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                            {item.pos}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.88rem', marginBottom: '0.35rem' }}>{item.definition}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                          “{item.example}”
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'notes' && (
                  <div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                      Summarize the main idea in your own words to boost retention:
                    </p>
                    <textarea
                      className="notes-area"
                      placeholder="Write your key takeaways here..."
                      value={progress.notes[activePassage.id] || ''}
                      onChange={(e) => handleNoteChange(e.target.value)}
                    />
                  </div>
                )}
              </aside>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
