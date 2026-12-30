import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Brain,
  CheckCircle2,
  Flame,
  Headphones,
  LayoutDashboard,
  LogIn,
  LogOut,
  Moon,
  NotebookPen,
  Plus,
  Shield,
  Sparkles,
  Sun,
  Trophy,
  User,
  Volume2,
  X,
} from 'lucide-react';
import { PASSAGES } from './data/passages';
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
  updateProfile,
} from './utils/auth';
import { dbGet, dbPut } from './utils/db';

const STORAGE_KEY = 'readora_progress_v1';
const PASSAGES_STORAGE_KEY = 'readora_passages_v1';

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('readora_theme') || 'light');
  const [passages, setPassages] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(PASSAGES_STORAGE_KEY));
      return Array.isArray(saved) && saved.length > 0 ? saved : PASSAGES;
    } catch {
      return PASSAGES;
    }
  });
  const [editingPassageId, setEditingPassageId] = useState(null);
  const [adminForm, setAdminForm] = useState({
    title: '',
    category: 'Science',
    topic: '',
    level: 'Intermediate',
    readTime: '4 min read',
    summary: '',
    paragraphsText: '',
    question: '',
    opt0: '',
    opt1: '',
    opt2: '',
    opt3: '',
    correctIndex: 0,
    explanation: '',
  });
  const [user, setUser] = useState(() => getCurrentUser());
  const [authModal, setAuthModal] = useState(null); // 'login' | 'register' | null
  const [profileOpen, setProfileOpen] = useState(false);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', readingGoal: 'Intermediate' });
  const [authError, setAuthError] = useState('');
  const [profileForm, setProfileForm] = useState({ name: '', readingGoal: 'Intermediate', bio: '' });
  const [profileSaved, setProfileSaved] = useState(false);
  const [view, setView] = useState('landing');
  const [selectedId, setSelectedId] = useState(null);
  const [category, setCategory] = useState('All');
  const [topicFilter, setTopicFilter] = useState('All');
  const [levelFilter, setLevelFilter] = useState('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [fontSize, setFontSize] = useState(18);
  const [activeTab, setActiveTab] = useState('quiz');
  const [activeVocabWord, setActiveVocabWord] = useState(null);
  const [noteSavedToast, setNoteSavedToast] = useState(false);
  const [certificateOpen, setCertificateOpen] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [sessionAnswers, setSessionAnswers] = useState([]);
  const [quizMode, setQuizMode] = useState('mcq'); // 'mcq' | 'tf' | 'fill'
  const [tfAnswers, setTfAnswers] = useState({});
  const [fillInputs, setFillInputs] = useState({});
  const [fillChecked, setFillChecked] = useState({});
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

  const storageKey = user ? `${STORAGE_KEY}_${user.id}` : `${STORAGE_KEY}_guest`;

  useEffect(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey));
      setProgress(parsed || { xp: 0, completed: {}, notes: {}, saved: {}, activities: [] });
    } catch {
      setProgress({ xp: 0, completed: {}, notes: {}, saved: {}, activities: [] });
    }
  }, [storageKey]);

  useEffect(() => {
    let active = true;
    dbGet('progress', storageKey).then((record) => {
      if (active && record?.data) {
        setProgress(record.data);
      }
    });
    return () => {
      active = false;
    };
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(progress));
    dbPut('progress', { id: storageKey, data: progress });
  }, [progress, storageKey]);

  useEffect(() => {
    localStorage.setItem(PASSAGES_STORAGE_KEY, JSON.stringify(passages));
    dbPut('passages', { id: 'library', items: passages });
  }, [passages]);

  useEffect(() => {
    if (user) {
      dbPut('profiles', user);
    }
  }, [user]);

  const resetAdminForm = () => {
    setEditingPassageId(null);
    setAdminForm({
      title: '',
      category: 'Science',
      topic: '',
      level: 'Intermediate',
      readTime: '4 min read',
      summary: '',
      paragraphsText: '',
      question: '',
      opt0: '',
      opt1: '',
      opt2: '',
      opt3: '',
      correctIndex: 0,
      explanation: '',
    });
  };

  const handleAdminSave = (e) => {
    e.preventDefault();
    const paragraphs = adminForm.paragraphsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    if (!adminForm.title.trim() || paragraphs.length === 0) return;

    const newQuestion = {
      question: adminForm.question.trim() || 'What is the main idea of this passage?',
      options: [
        adminForm.opt0.trim() || 'Option A',
        adminForm.opt1.trim() || 'Option B',
        adminForm.opt2.trim() || 'Option C',
        adminForm.opt3.trim() || 'Option D',
      ],
      correctIndex: Number(adminForm.correctIndex) || 0,
      explanation: adminForm.explanation.trim() || 'Review the passage for details.',
    };

    if (editingPassageId) {
      setPassages((prev) =>
        prev.map((p) =>
          p.id === editingPassageId
            ? {
                ...p,
                title: adminForm.title.trim(),
                category: adminForm.category.trim() || 'General',
                topic: adminForm.topic.trim() || 'General',
                level: adminForm.level,
                readTime: adminForm.readTime.trim() || '3 min read',
                summary: adminForm.summary.trim(),
                paragraphs,
                questions: [newQuestion, ...(p.questions || []).slice(1)],
              }
            : p
        )
      );
    } else {
      const created = {
        id: `custom-${Date.now()}`,
        title: adminForm.title.trim(),
        category: adminForm.category.trim() || 'General',
        topic: adminForm.topic.trim() || 'General',
        level: adminForm.level,
        readTime: adminForm.readTime.trim() || '3 min read',
        accent: '#4f46e5',
        summary: adminForm.summary.trim(),
        paragraphs,
        vocabulary: [],
        concepts: [],
        trueFalse: [],
        fillBlanks: [],
        questions: [newQuestion],
      };
      setPassages((prev) => [created, ...prev]);
    }
    resetAdminForm();
  };

  const handleAdminEdit = (p) => {
    const q = p.questions?.[0] || {};
    setEditingPassageId(p.id);
    setAdminForm({
      title: p.title || '',
      category: p.category || 'Science',
      topic: p.topic || '',
      level: p.level || 'Intermediate',
      readTime: p.readTime || '4 min read',
      summary: p.summary || '',
      paragraphsText: (p.paragraphs || []).join('\n\n'),
      question: q.question || '',
      opt0: q.options?.[0] || '',
      opt1: q.options?.[1] || '',
      opt2: q.options?.[2] || '',
      opt3: q.options?.[3] || '',
      correctIndex: q.correctIndex ?? 0,
      explanation: q.explanation || '',
    });
  };

  const handleAdminDelete = (id) => {
    setPassages((prev) => prev.filter((p) => p.id !== id));
    if (editingPassageId === id) resetAdminForm();
    if (selectedId === id) setSelectedId(null);
  };

  const openAuthModal = (mode) => {
    setAuthError('');
    setAuthForm({ name: '', email: '', password: '', readingGoal: 'Intermediate' });
    setAuthModal(mode);
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      const authedUser =
        authModal === 'register'
          ? await registerUser(authForm)
          : await loginUser({ email: authForm.email, password: authForm.password });
      setUser(authedUser);
      setAuthModal(null);
      setView('library');
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    }
  };

  const handleLogout = () => {
    logoutUser();
    setUser(null);
    setProfileOpen(false);
    setSelectedId(null);
    setView('landing');
  };

  const openProfile = () => {
    if (!user) return;
    setProfileSaved(false);
    setProfileForm({
      name: user.name || '',
      readingGoal: user.readingGoal || 'Intermediate',
      bio: user.bio || '',
    });
    setProfileOpen(true);
  };

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!user) return;
    const updated = updateProfile(user.id, profileForm);
    setUser(updated);
    setProfileSaved(true);
  };

  const categories = ['All', ...new Set(passages.map((p) => p.category))];
  const topics = ['All', ...new Set(passages.map((p) => p.topic))];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const hasActiveFilters =
    category !== 'All' || topicFilter !== 'All' || levelFilter !== 'All' || savedOnly || searchQuery.trim() !== '';

  const clearFilters = () => {
    setCategory('All');
    setTopicFilter('All');
    setLevelFilter('All');
    setSavedOnly(false);
    setSearchQuery('');
  };

  const filteredPassages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return passages.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchTopic = topicFilter === 'All' || p.topic === topicFilter;
      const matchLevel = levelFilter === 'All' || p.level === levelFilter;
      const matchSaved = !savedOnly || Boolean(progress.saved?.[p.id]);
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.topic.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        (p.vocabulary || []).some((v) => v.word.toLowerCase().includes(q));
      return matchCat && matchTopic && matchLevel && matchSaved && matchQuery;
    });
  }, [passages, category, topicFilter, levelFilter, savedOnly, searchQuery, progress.saved]);

  const activePassage = passages.find((p) => p.id === selectedId) || null;
  const completedCount = Object.keys(progress.completed).length;

  const todayKey = new Date().toISOString().slice(0, 10);
  const dailyPassage = PASSAGES[new Date().getDate() % PASSAGES.length];
  const dailyCompleted = Boolean(progress.completed[dailyPassage.id]);
  const dailyHasNote = Boolean(progress.notes?.[dailyPassage.id]?.trim());

  const recommendedPassages = useMemo(() => {
    const targetLevel =
      overallAccuracy >= 80
        ? 'Advanced'
        : user?.readingGoal || 'Intermediate';

    return PASSAGES.map((p) => {
      let score = 0;
      let reason = 'Explore new topic';
      if (!progress.completed[p.id]) score += 3;
      if (p.level === targetLevel) {
        score += 2;
        reason = overallAccuracy >= 80 ? `Recommended for ${overallAccuracy}% accuracy` : `Matches ${targetLevel} level`;
      } else if (progress.saved?.[p.id]) {
        score += 1;
        reason = 'From your Saved Cards';
      }
      return { ...p, recScore: score, recReason: reason };
    })
      .sort((a, b) => b.recScore - a.recScore)
      .slice(0, 3);
  }, [progress.completed, progress.saved, overallAccuracy, user?.readingGoal]);

  const historyList = progress.history || [];
  const totalAnswered = historyList.reduce((acc, h) => acc + (h.total || 0), 0);
  const totalCorrect = historyList.reduce((acc, h) => acc + (h.score || 0), 0);
  const overallAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  const shuffleList = (items) => {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  const openPassage = (id) => {
    const p = PASSAGES.find((item) => item.id === id);
    if (p) {
      setShuffledQuestions(shuffleList(p.questions));
      setProgress((prev) => ({
        ...prev,
        activities: [
          { id: Date.now(), text: `Opened "${p.title}"`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
          ...(prev.activities || []).slice(0, 7),
        ],
      }));
    }
    setSelectedId(id);
    setQuizIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setQuizFinished(false);
    setSessionAnswers([]);
    setQuizMode('mcq');
    setTfAnswers({});
    setFillInputs({});
    setFillChecked({});
    setActiveTab('quiz');
    setActiveVocabWord(null);
  };

  const toggleSavePassage = (id) => {
    setProgress((prev) => {
      const nextSaved = { ...(prev.saved || {}) };
      if (nextSaved[id]) delete nextSaved[id];
      else nextSaved[id] = true;
      return { ...prev, saved: nextSaved };
    });
  };

  const activeQuestions = shuffledQuestions.length > 0 ? shuffledQuestions : activePassage?.questions || [];

  const handleAnswer = (optionIdx) => {
    if (selectedOption !== null || !activePassage) return;
    setSelectedOption(optionIdx);
    const currentQ = activeQuestions[quizIndex];
    const isCorrect = optionIdx === currentQ.correctIndex;
    setSessionAnswers((prev) => [
      ...prev,
      {
        question: currentQ.question,
        selected: currentQ.options[optionIdx],
        isCorrect,
      },
    ]);
    if (isCorrect) {
      setQuizScore((s) => s + 1);
      setProgress((prev) => ({
        ...prev,
        xp: prev.xp + 25,
      }));
    }
  };

  const handleNextQuestion = () => {
    if (!activePassage) return;
    if (quizIndex + 1 < activeQuestions.length) {
      setQuizIndex((i) => i + 1);
      setSelectedOption(null);
    } else {
      setProgress((prev) => ({
        ...prev,
        xp: prev.completed[activePassage.id] ? prev.xp : prev.xp + 50,
        streak: prev.lastActiveDate === todayKey ? prev.streak || 1 : (prev.streak || 0) + 1,
        lastActiveDate: todayKey,
        completed: { ...prev.completed, [activePassage.id]: true },
        quizScores: {
          ...(prev.quizScores || {}),
          [activePassage.id]: { score: quizScore, total: activeQuestions.length },
        },
        history: [
          {
            id: Date.now(),
            passageId: activePassage.id,
            title: activePassage.title,
            category: activePassage.category,
            score: quizScore,
            total: activeQuestions.length,
            answers: sessionAnswers,
            completedAt: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
          },
          ...(prev.history || []).slice(0, 9),
        ],
      }));
      setQuizFinished(true);
    }
  };

  const handleNoteChange = (text) => {
    if (!activePassage) return;
    setNoteSavedToast(false);
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [activePassage.id]: text },
    }));
  };

  const handleDeleteNote = (passageId) => {
    setProgress((prev) => {
      const nextNotes = { ...(prev.notes || {}) };
      delete nextNotes[passageId];
      return { ...prev, notes: nextNotes };
    });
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
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setSelectedId(null);
                setView('dashboard');
              }}
              title="Personalized Dashboard"
            >
              <LayoutDashboard size={16} /> Dashboard
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setSelectedId(null);
                setView('admin');
              }}
              title="Administrator Dashboard"
            >
              <Shield size={16} /> Admin
            </button>
            <span className="stat-pill" title="Total Experience Points">
              <Sparkles size={15} color="#4f46e5" />
              {progress.xp} XP
            </span>
            <span className="stat-pill" title="Learning Streak">
              <Flame size={15} color="#f59e0b" />
              {progress.streak || 0}d Streak
            </span>
            <span className="stat-pill" title="Completed Passages">
              {completedCount}/{PASSAGES.length} Read
            </span>
            {user ? (
              <>
                <button type="button" className="btn-secondary" onClick={openProfile} title="Manage Profile">
                  <User size={16} /> {user.name.split(' ')[0]}
                </button>
                <button type="button" className="icon-btn" onClick={handleLogout} title="Log out" aria-label="Log out">
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <button type="button" className="btn-primary" onClick={() => openAuthModal('login')}>
                <LogIn size={16} /> Sign In
              </button>
            )}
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
        ) : !activePassage && view === 'admin' ? (
          <>
            <section className="hero">
              <div>
                <h1>Administrator Content Dashboard</h1>
                <p>
                  Create, update, delete, and organize reading cards, passages, categories, and
                  quiz questions.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setPassages(PASSAGES);
                    resetAdminForm();
                  }}
                >
                  Reset Default Library
                </button>
                <button type="button" className="btn-primary" onClick={() => setView('library')}>
                  View Library
                </button>
              </div>
            </section>

            <div className="dash-grid">
              <div className="dash-panel">
                <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Plus size={18} /> {editingPassageId ? 'Edit Reading Card' : 'Create New Reading Card'}
                </h2>
                <form onSubmit={handleAdminSave}>
                  <div className="form-group">
                    <label className="form-label">Title</label>
                    <input
                      className="form-input"
                      required
                      placeholder="e.g., The Science of Sleep"
                      value={adminForm.title}
                      onChange={(e) => setAdminForm({ ...adminForm, title: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                    <div className="form-group">
                      <label className="form-label">Category</label>
                      <input
                        className="form-input"
                        required
                        placeholder="Science, History..."
                        value={adminForm.category}
                        onChange={(e) => setAdminForm({ ...adminForm, category: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Topic</label>
                      <input
                        className="form-input"
                        placeholder="e.g., Neuroscience"
                        value={adminForm.topic}
                        onChange={(e) => setAdminForm({ ...adminForm, topic: e.target.value })}
                      />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.65rem' }}>
                    <div className="form-group">
                      <label className="form-label">Difficulty Level</label>
                      <select
                        className="form-input"
                        value={adminForm.level}
                        onChange={(e) => setAdminForm({ ...adminForm, level: e.target.value })}
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Read Time</label>
                      <input
                        className="form-input"
                        value={adminForm.readTime}
                        onChange={(e) => setAdminForm({ ...adminForm, readTime: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Summary</label>
                    <input
                      className="form-input"
                      placeholder="Brief description of the passage..."
                      value={adminForm.summary}
                      onChange={(e) => setAdminForm({ ...adminForm, summary: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Passage Paragraphs (one per line)</label>
                    <textarea
                      className="form-input"
                      rows={4}
                      required
                      placeholder="Write passage paragraphs..."
                      value={adminForm.paragraphsText}
                      onChange={(e) => setAdminForm({ ...adminForm, paragraphsText: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Quiz Question</label>
                    <input
                      className="form-input"
                      placeholder="Comprehension question..."
                      value={adminForm.question}
                      onChange={(e) => setAdminForm({ ...adminForm, question: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
                    <input className="form-input" placeholder="Option A" value={adminForm.opt0} onChange={(e) => setAdminForm({ ...adminForm, opt0: e.target.value })} />
                    <input className="form-input" placeholder="Option B" value={adminForm.opt1} onChange={(e) => setAdminForm({ ...adminForm, opt1: e.target.value })} />
                    <input className="form-input" placeholder="Option C" value={adminForm.opt2} onChange={(e) => setAdminForm({ ...adminForm, opt2: e.target.value })} />
                    <input className="form-input" placeholder="Option D" value={adminForm.opt3} onChange={(e) => setAdminForm({ ...adminForm, opt3: e.target.value })} />
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '0.65rem', marginBottom: '0.9rem' }}>
                    <select
                      className="form-input"
                      value={adminForm.correctIndex}
                      onChange={(e) => setAdminForm({ ...adminForm, correctIndex: Number(e.target.value) })}
                    >
                      <option value={0}>Correct: A</option>
                      <option value={1}>Correct: B</option>
                      <option value={2}>Correct: C</option>
                      <option value={3}>Correct: D</option>
                    </select>
                    <input
                      className="form-input"
                      placeholder="Answer explanation..."
                      value={adminForm.explanation}
                      onChange={(e) => setAdminForm({ ...adminForm, explanation: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '0.6rem' }}>
                    <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                      {editingPassageId ? 'Update Card' : 'Create Card'}
                    </button>
                    {editingPassageId && (
                      <button type="button" className="btn-secondary" onClick={resetAdminForm}>
                        Cancel
                      </button>
                    )}
                  </div>
                </form>
              </div>

              <div className="dash-panel">
                <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>
                  Manage Reading Cards ({passages.length})
                </h2>
                {passages.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      padding: '0.85rem',
                      borderRadius: 12,
                      border: '1px solid var(--border)',
                      background: 'var(--surface-muted)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <div>
                        <strong>{p.title}</strong>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {p.category} · {p.topic} · {p.level}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '0.4rem' }}>
                        <button type="button" className="btn-secondary" onClick={() => handleAdminEdit(p)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn-secondary"
                          style={{ color: 'var(--danger)' }}
                          onClick={() => handleAdminDelete(p.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : !activePassage && view === 'dashboard' ? (
          <>
            <section className="hero">
              <div>
                <h1>{user ? `${user.name}'s Learning Dashboard` : 'Your Learning Dashboard'}</h1>
                <p>
                  Track your reading activities, category mastery, saved cards, and recent
                  achievements.
                </p>
              </div>
              <button type="button" className="btn-primary" onClick={() => setView('library')}>
                Browse Library <ArrowRight size={16} />
              </button>
            </section>

            <div className="dash-stats-grid">
              <div className="dash-stat-card">
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total XP</span>
                <div className="dash-stat-value">{progress.xp} XP</div>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Active Recall Rewards</span>
              </div>
              <div className="dash-stat-card">
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Passages Completed</span>
                <div className="dash-stat-value">{completedCount}/{PASSAGES.length}</div>
                <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>
                  {Math.round((completedCount / PASSAGES.length) * 100)}% Library Mastery
                </span>
              </div>
              <div className="dash-stat-card">
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Saved Cards</span>
                <div className="dash-stat-value">{Object.keys(progress.saved || {}).length}</div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Bookmarked Passages</span>
              </div>
              <div className="dash-stat-card">
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Quiz Accuracy</span>
                <div className="dash-stat-value">{overallAccuracy}%</div>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>
                  {totalCorrect}/{totalAnswered} Questions Correct
                </span>
              </div>
              <div className="dash-stat-card">
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>Study Notes</span>
                <div className="dash-stat-value">
                  {Object.values(progress.notes || {}).filter((n) => n && n.trim().length > 0).length}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Personal Summaries</span>
              </div>
            </div>

            <div className="dash-grid">
              <div>
                <div className="dash-panel">
                  <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Learning Progress by Category</h2>
                  {categories
                    .filter((c) => c !== 'All')
                    .map((cat) => {
                      const catPassages = PASSAGES.filter((p) => p.category === cat);
                      const catDone = catPassages.filter((p) => progress.completed[p.id]).length;
                      const pct = Math.round((catDone / catPassages.length) * 100);
                      return (
                        <div key={cat} style={{ marginBottom: '0.9rem' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', fontWeight: 600 }}>
                            <span>{cat}</span>
                            <span>{catDone}/{catPassages.length} ({pct}%)</span>
                          </div>
                          <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${pct}%` }} />
                          </div>
                        </div>
                      );
                    })}
                </div>

                <div className="dash-panel">
                  <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Saved Cards</h2>
                  {Object.keys(progress.saved || {}).length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      No saved cards yet. Bookmark any passage in the Library to access it quickly here.
                    </p>
                  ) : (
                    PASSAGES.filter((p) => progress.saved?.[p.id]).map((p) => (
                      <div
                        key={p.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '0.75rem',
                          borderRadius: 10,
                          border: '1px solid var(--border)',
                          marginBottom: '0.6rem',
                        }}
                      >
                        <div>
                          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{p.title}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {p.category} · {p.readTime}
                          </div>
                        </div>
                        <button type="button" className="btn-secondary" onClick={() => openPassage(p.id)}>
                          Read
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <div className="dash-panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <h2 style={{ fontSize: '1.15rem' }}>Badges, Milestones &amp; Rewards</h2>
                    <span className="badge">{progress.streak || 0} Day Streak</span>
                  </div>
                  {[
                    {
                      title: 'First Steps',
                      desc: 'Earn your first 25 XP · Reward: +25 XP',
                      unlocked: progress.xp >= 25,
                    },
                    {
                      title: 'Deep Reader',
                      desc: 'Complete at least 1 passage · Reward: Bronze Badge',
                      unlocked: completedCount >= 1,
                    },
                    {
                      title: 'Note Taker',
                      desc: 'Write a personal study note · Reward: Scholar Badge',
                      unlocked: Object.values(progress.notes || {}).some((n) => n && n.trim().length > 0),
                    },
                    {
                      title: 'Accuracy Star',
                      desc: 'Achieve 80%+ overall quiz accuracy · Reward: Gold Badge',
                      unlocked: overallAccuracy >= 80 && totalAnswered > 0,
                    },
                    {
                      title: 'Library Master',
                      desc: 'Complete all passages · Reward: Completion Certificate',
                      unlocked: completedCount === PASSAGES.length,
                    },
                  ].map((ach) => (
                    <div key={ach.title} className={`achievement-item ${ach.unlocked ? '' : 'locked'}`}>
                      <Award size={22} color={ach.unlocked ? '#f59e0b' : 'var(--text-muted)'} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{ach.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{ach.desc}</div>
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ width: '100%', marginTop: '0.5rem' }}
                    onClick={() => setCertificateOpen(true)}
                  >
                    <Award size={16} /> View Completion Certificate
                  </button>
                </div>

                <div className="dash-panel">
                  <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Reading Activities</h2>
                  {(progress.activities || []).length === 0 ? (
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      Your recent reading sessions will appear here.
                    </p>
                  ) : (
                    (progress.activities || []).map((act) => (
                      <div
                        key={act.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.86rem',
                          padding: '0.5rem 0',
                          borderBottom: '1px solid var(--border)',
                        }}
                      >
                        <span>{act.text}</span>
                        <span style={{ color: 'var(--text-muted)' }}>{act.time}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className="dash-panel">
              <h2 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>Performance Report</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
                <div style={{ padding: '0.85rem', borderRadius: 10, background: 'var(--surface-muted)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Quizzes Completed</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>{historyList.length}</div>
                </div>
                <div style={{ padding: '0.85rem', borderRadius: 10, background: 'var(--surface-muted)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Overall Accuracy</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--success)' }}>{overallAccuracy}%</div>
                </div>
                <div style={{ padding: '0.85rem', borderRadius: 10, background: 'var(--surface-muted)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Library Completion</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                    {Math.round((completedCount / PASSAGES.length) * 100)}%
                  </div>
                </div>
                <div style={{ padding: '0.85rem', borderRadius: 10, background: 'var(--surface-muted)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Recommended Focus</div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.2rem' }}>
                    {overallAccuracy >= 80 ? 'Try Advanced Passages' : 'Review Concepts & Vocab'}
                  </div>
                </div>
              </div>
            </div>

            <div className="dash-panel">
              <h2 style={{ fontSize: '1.15rem', marginBottom: '0.85rem' }}>Recommended for You</h2>
              <div className="passage-grid">
                {recommendedPassages.map((p) => (
                  <div key={p.id} className="passage-card" style={{ padding: '1rem' }}>
                    <div>
                      <div className="card-meta">
                        <span className="badge">{p.category}</span>
                        <span style={{ color: 'var(--primary)', fontSize: '0.76rem' }}>{p.recReason}</span>
                      </div>
                      <h3 style={{ fontSize: '1.05rem', margin: '0.45rem 0 0.3rem' }}>{p.title}</h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{p.summary}</p>
                    </div>
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ marginTop: '0.5rem' }}
                      onClick={() => openPassage(p.id)}
                    >
                      {progress.completed[p.id] ? 'Review' : 'Start Reading'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="dash-panel">
              <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>My Study Notes</h2>
              {Object.entries(progress.notes || {}).filter(([, text]) => text && text.trim()).length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  No personal notes yet. Open any reading card and use the Notes tab to write and
                  save your takeaways.
                </p>
              ) : (
                Object.entries(progress.notes || {})
                  .filter(([, text]) => text && text.trim())
                  .map(([passageId, text]) => {
                    const p = PASSAGES.find((item) => item.id === passageId);
                    if (!p) return null;
                    return (
                      <div
                        key={passageId}
                        style={{
                          padding: '0.9rem',
                          borderRadius: 12,
                          border: '1px solid var(--border)',
                          background: 'var(--surface-muted)',
                          marginBottom: '0.75rem',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem', gap: '0.5rem', flexWrap: 'wrap' }}>
                          <strong>{p.title}</strong>
                          <div style={{ display: 'flex', gap: '0.4rem' }}>
                            <button
                              type="button"
                              className="btn-secondary"
                              onClick={() => {
                                openPassage(p.id);
                                setActiveTab('notes');
                              }}
                            >
                              Edit Note
                            </button>
                            <button
                              type="button"
                              className="btn-secondary"
                              style={{ color: 'var(--danger)' }}
                              onClick={() => handleDeleteNote(passageId)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                        <p style={{ fontSize: '0.88rem', whiteSpace: 'pre-wrap', color: 'var(--text-muted)' }}>
                          {text}
                        </p>
                      </div>
                    );
                  })
              )}
            </div>

            <div className="dash-panel">
              <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem' }}>Learning History</h2>
              {(progress.history || []).length === 0 ? (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  Complete a reading passage quiz to record your score, selected answers, and
                  learning decisions here.
                </p>
              ) : (
                (progress.history || []).map((entry) => (
                  <div
                    key={entry.id}
                    style={{
                      padding: '0.9rem',
                      borderRadius: 12,
                      border: '1px solid var(--border)',
                      background: 'var(--surface-muted)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <div>
                        <strong>{entry.title}</strong>{' '}
                        <span className="badge" style={{ marginLeft: 6 }}>{entry.category}</span>
                      </div>
                      <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>
                        Score: {entry.score}/{entry.total} · {entry.completedAt}
                      </span>
                    </div>
                    {entry.answers && entry.answers.length > 0 && (
                      <ul style={{ paddingLeft: '1.1rem', margin: 0, fontSize: '0.84rem' }}>
                        {entry.answers.map((ans, idx) => (
                          <li key={idx} style={{ marginBottom: '0.25rem' }}>
                            <span style={{ color: ans.isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                              [{ans.isCorrect ? 'Correct' : 'Incorrect'}]
                            </span>{' '}
                            {ans.question} — <em>Selected: “{ans.selected}”</em>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        ) : !activePassage ? (
          <>
            <section className="hero">
              <div>
                <span className="landing-eyebrow" style={{ marginBottom: '0.6rem' }}>
                  <Flame size={14} /> Daily Reading Challenge · {todayKey}
                </span>
                <h1>{dailyPassage.title}</h1>
                <p>
                  {dailyPassage.summary}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.85rem', fontSize: '0.84rem', fontWeight: 600 }}>
                  <span style={{ color: dailyCompleted ? 'var(--success)' : 'var(--text-muted)' }}>
                    {dailyCompleted ? '✓' : '○'} Complete Passage &amp; Quiz (+75 XP)
                  </span>
                  <span style={{ color: dailyHasNote ? 'var(--success)' : 'var(--text-muted)' }}>
                    {dailyHasNote ? '✓' : '○'} Write Key Takeaway Note
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', minWidth: 220 }}>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => openPassage(dailyPassage.id)}
                >
                  {dailyCompleted ? 'Review Daily Challenge' : 'Start Daily Challenge'}
                </button>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600 }}>
                  <span>Library Mastery</span>
                  <span>{Math.round((completedCount / PASSAGES.length) * 100)}%</span>
                </div>
                <div className="progress-track" style={{ marginTop: 0 }}>
                  <div
                    className="progress-fill"
                    style={{ width: `${(completedCount / PASSAGES.length) * 100}%` }}
                  />
                </div>
              </div>
            </section>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center', flex: 1 }}>
                <input
                  type="search"
                  className="form-input"
                  style={{ maxWidth: 300 }}
                  placeholder="Search title, topic, keyword, or vocab..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <select
                  className="form-input"
                  style={{ maxWidth: 200 }}
                  value={topicFilter}
                  onChange={(e) => setTopicFilter(e.target.value)}
                  aria-label="Filter by topic"
                >
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t === 'All' ? 'All Topics' : t}
                    </option>
                  ))}
                </select>
                {hasActiveFilters && (
                  <button type="button" className="btn-secondary" onClick={clearFilters}>
                    Clear Filters
                  </button>
                )}
              </div>
              <div className="filter-row" style={{ marginBottom: 0 }}>
                {levels.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`filter-chip ${levelFilter === lvl ? 'active' : ''}`}
                    onClick={() => setLevelFilter(lvl)}
                  >
                    {lvl === 'All' ? 'All Levels' : lvl}
                  </button>
                ))}
              </div>
            </div>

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
              <button
                type="button"
                className={`filter-chip ${savedOnly ? 'active' : ''}`}
                onClick={() => setSavedOnly((s) => !s)}
              >
                ★ Saved ({Object.keys(progress.saved || {}).length})
              </button>
            </div>

            <section className="passage-grid">
              {filteredPassages.map((passage) => {
                const isDone = Boolean(progress.completed[passage.id]);
                return (
                  <article key={passage.id} className="passage-card">
                    <div>
                      <div className="card-meta">
                        <span className="badge">{passage.category} · {passage.topic}</span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {passage.level} · {passage.readTime}
                        </span>
                      </div>
                      <h2 className="card-title">{passage.title}</h2>
                      <p className="card-summary">{passage.summary}</p>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <button
                          type="button"
                          className="btn-primary"
                          onClick={() => openPassage(passage.id)}
                        >
                          {isDone ? 'Review Passage' : 'Start Reading'}
                        </button>
                        <button
                          type="button"
                          className="icon-btn"
                          title={progress.saved?.[passage.id] ? 'Remove Saved Card' : 'Save Card'}
                          onClick={() => toggleSavePassage(passage.id)}
                        >
                          <Bookmark
                            size={16}
                            fill={progress.saved?.[passage.id] ? 'var(--primary)' : 'none'}
                            color={progress.saved?.[passage.id] ? 'var(--primary)' : 'currentColor'}
                          />
                        </button>
                      </div>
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
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => toggleSavePassage(activePassage.id)}
                  title={progress.saved?.[activePassage.id] ? 'Remove Bookmark' : 'Bookmark Card'}
                >
                  <Bookmark
                    size={16}
                    fill={progress.saved?.[activePassage.id] ? 'var(--primary)' : 'none'}
                    color={progress.saved?.[activePassage.id] ? 'var(--primary)' : 'currentColor'}
                  />
                  {progress.saved?.[activePassage.id] ? 'Saved' : 'Save'}
                </button>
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
                  {activePassage.learningObjectives && (
                    <div style={{ padding: '0.9rem 1.1rem', borderRadius: 12, background: 'var(--primary-soft)', marginBottom: '1.35rem', fontFamily: 'Inter, sans-serif', fontSize: '0.9rem' }}>
                      <strong style={{ color: 'var(--primary)', display: 'block', marginBottom: '0.35rem' }}>
                        Learning Objectives
                      </strong>
                      <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
                        {activePassage.learningObjectives.map((obj, idx) => (
                          <li key={idx} style={{ marginBottom: '0.2rem' }}>{obj}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activePassage.paragraphs.map((para, i) => (
                    <p key={i}>{renderParagraphWithVocab(para, activePassage.vocabulary)}</p>
                  ))}

                  {activePassage.keyTakeaways && (
                    <div style={{ padding: '1rem 1.15rem', borderRadius: 12, background: 'var(--surface-muted)', border: '1px solid var(--border)', marginTop: '1.5rem', fontFamily: 'Inter, sans-serif', fontSize: '0.92rem' }}>
                      <strong style={{ display: 'block', marginBottom: '0.4rem' }}>
                        Key Takeaways
                      </strong>
                      <ul style={{ paddingLeft: '1.2rem', margin: 0 }}>
                        {activePassage.keyTakeaways.map((item, idx) => (
                          <li key={idx} style={{ marginBottom: '0.25rem' }}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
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
                    className={`tab-btn ${activeTab === 'concepts' ? 'active' : ''}`}
                    onClick={() => setActiveTab('concepts')}
                  >
                    Concepts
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
                  <>
                    <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem' }}>
                      <button
                        type="button"
                        className={`filter-chip ${quizMode === 'mcq' ? 'active' : ''}`}
                        style={{ flex: 1, padding: '0.35rem 0.5rem', fontSize: '0.8rem' }}
                        onClick={() => setQuizMode('mcq')}
                      >
                        Multiple Choice
                      </button>
                      <button
                        type="button"
                        className={`filter-chip ${quizMode === 'tf' ? 'active' : ''}`}
                        style={{ flex: 1, padding: '0.35rem 0.5rem', fontSize: '0.8rem' }}
                        onClick={() => setQuizMode('tf')}
                      >
                        True / False
                      </button>
                      <button
                        type="button"
                        className={`filter-chip ${quizMode === 'fill' ? 'active' : ''}`}
                        style={{ flex: 1, padding: '0.35rem 0.5rem', fontSize: '0.8rem' }}
                        onClick={() => setQuizMode('fill')}
                      >
                        Fill Blank
                      </button>
                    </div>

                    {quizMode === 'fill' ? (
                      <div>
                        {(activePassage.fillBlanks || []).map((item, idx) => {
                          const val = fillInputs[idx] || '';
                          const checked = Boolean(fillChecked[idx]);
                          const isCorrect = val.trim().toLowerCase() === item.answer.toLowerCase();
                          return (
                            <div key={idx} className="vocab-card" style={{ marginBottom: '0.85rem' }}>
                              <p style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                                {idx + 1}. {item.sentence}
                              </p>
                              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                                Hint: {item.hint}
                              </p>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                  type="text"
                                  className="form-input"
                                  placeholder="Type missing word..."
                                  disabled={checked}
                                  value={val}
                                  onChange={(e) =>
                                    setFillInputs((prev) => ({ ...prev, [idx]: e.target.value }))
                                  }
                                />
                                <button
                                  type="button"
                                  className="btn-primary"
                                  disabled={checked || !val.trim()}
                                  onClick={() => {
                                    setFillChecked((prev) => ({ ...prev, [idx]: true }));
                                    if (val.trim().toLowerCase() === item.answer.toLowerCase()) {
                                      setProgress((prev) => ({ ...prev, xp: prev.xp + 20 }));
                                    }
                                  }}
                                >
                                  Check
                                </button>
                              </div>
                              {checked && (
                                <p style={{ fontSize: '0.82rem', marginTop: '0.55rem', color: isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                                  {isCorrect
                                    ? 'Correct! (+20 XP)'
                                    : `Incorrect — expected "${item.answer}"`}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : quizMode === 'tf' ? (
                      <div>
                        {(activePassage.trueFalse || []).map((item, idx) => {
                          const userAns = tfAnswers[idx];
                          const answered = userAns !== undefined;
                          const isCorrect = userAns === item.answer;
                          return (
                            <div key={idx} className="vocab-card" style={{ marginBottom: '0.85rem' }}>
                              <p style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.65rem' }}>
                                {idx + 1}. {item.statement}
                              </p>
                              <div style={{ display: 'flex', gap: '0.5rem' }}>
                                {[true, false].map((val) => {
                                  let cls = 'quiz-option';
                                  if (answered) {
                                    if (val === item.answer) cls += ' correct';
                                    else if (val === userAns) cls += ' wrong';
                                  }
                                  return (
                                    <button
                                      key={String(val)}
                                      type="button"
                                      disabled={answered}
                                      className={cls}
                                      style={{ flex: 1, textAlign: 'center', marginBottom: 0, padding: '0.5rem' }}
                                      onClick={() => {
                                        setTfAnswers((prev) => ({ ...prev, [idx]: val }));
                                        if (val === item.answer) {
                                          setProgress((prev) => ({ ...prev, xp: prev.xp + 15 }));
                                        }
                                      }}
                                    >
                                      {val ? 'True' : 'False'}
                                    </button>
                                  );
                                })}
                              </div>
                              {answered && (
                                <p style={{ fontSize: '0.82rem', marginTop: '0.55rem', color: isCorrect ? 'var(--success)' : 'var(--danger)', fontWeight: 600 }}>
                                  {isCorrect ? 'Correct! (+15 XP) — ' : 'Incorrect — '}
                                  <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>{item.explanation}</span>
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    ) : quizFinished ? (
                    <div style={{ textAlign: 'center', padding: '1rem 0.5rem' }}>
                      <Trophy size={36} color="#f59e0b" style={{ marginBottom: '0.5rem' }} />
                      <h3 style={{ marginBottom: '0.35rem' }}>Quiz Complete!</h3>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', marginBottom: '0.75rem' }}>
                        Final Score: <strong>{quizScore} / {activeQuestions.length}</strong> (
                        {Math.round((quizScore / activeQuestions.length) * 100)}% accuracy)
                      </p>
                      <div className="progress-track" style={{ marginBottom: '1rem' }}>
                        <div
                          className="progress-fill"
                          style={{ width: `${Math.round((quizScore / activeQuestions.length) * 100)}%` }}
                        />
                      </div>
                      <button
                        type="button"
                        className="btn-primary"
                        style={{ width: '100%' }}
                        onClick={() => {
                          setShuffledQuestions(shuffleList(activePassage.questions));
                          setQuizIndex(0);
                          setSelectedOption(null);
                          setQuizScore(0);
                          setQuizFinished(false);
                        }}
                      >
                        Retake Quiz (New Order)
                      </button>
                    </div>
                  ) : (
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.35rem' }}>
                        <span>
                          Question {quizIndex + 1} of {activeQuestions.length}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                          <strong>Score: {quizScore}</strong> · <Trophy size={14} color="#f59e0b" /> +25 XP
                        </span>
                      </div>
                      <div className="progress-track" style={{ marginBottom: '0.9rem' }}>
                        <div
                          className="progress-fill"
                          style={{ width: `${Math.round(((quizIndex + (selectedOption !== null ? 1 : 0)) / activeQuestions.length) * 100)}%` }}
                        />
                      </div>

                      <h3 style={{ fontSize: '1.02rem', marginBottom: '0.9rem' }}>
                        {activeQuestions[quizIndex].question}
                      </h3>

                      {activeQuestions[quizIndex].options.map((opt, idx) => {
                        const isSelected = selectedOption === idx;
                        const isCorrect = idx === activeQuestions[quizIndex].correctIndex;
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
                          <div
                            style={{
                              fontWeight: 700,
                              marginBottom: '0.35rem',
                              color:
                                selectedOption === activeQuestions[quizIndex].correctIndex
                                  ? 'var(--success)'
                                  : 'var(--danger)',
                            }}
                          >
                            {selectedOption === activeQuestions[quizIndex].correctIndex
                              ? 'Correct! (+25 XP)'
                              : 'Not quite — here is why:'}
                          </div>
                          <p style={{ marginBottom: '0.75rem' }}>
                            {activeQuestions[quizIndex].explanation}
                          </p>
                          <button type="button" className="btn-primary" style={{ width: '100%' }} onClick={handleNextQuestion}>
                            {quizIndex + 1 < activeQuestions.length ? 'Next Question' : 'Finish Quiz (+50 XP)'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
                )}

                {activeTab === 'concepts' && (
                  <div>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}>
                      Core concepts, clear explanations, and real-world examples from this passage.
                    </p>
                    {(activePassage.concepts || []).map((c) => (
                      <div key={c.title} className="vocab-card">
                        <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: '0.35rem', color: 'var(--primary)' }}>
                          {c.title}
                        </div>
                        <p style={{ fontSize: '0.88rem', marginBottom: '0.5rem' }}>{c.explanation}</p>
                        <div style={{ fontSize: '0.82rem', padding: '0.55rem 0.7rem', borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                          <strong>Real-World Example:</strong> {c.realWorldExample}
                        </div>
                      </div>
                    ))}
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
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                          <div>
                            <strong>{item.word}</strong>{' '}
                            {item.pronunciation && (
                              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: 4 }}>
                                {item.pronunciation}
                              </span>
                            )}
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                              {item.pos}
                            </span>
                            <button
                              type="button"
                              className="icon-btn"
                              style={{ width: 28, height: 28 }}
                              title={`Pronounce ${item.word}`}
                              onClick={() => {
                                if ('speechSynthesis' in window) {
                                  window.speechSynthesis.cancel();
                                  window.speechSynthesis.speak(new SpeechSynthesisUtterance(item.word));
                                }
                              }}
                            >
                              <Volume2 size={14} />
                            </button>
                          </div>
                        </div>
                        <p style={{ fontSize: '0.88rem', marginBottom: '0.4rem' }}>{item.definition}</p>
                        {item.synonyms && item.synonyms.length > 0 && (
                          <p style={{ fontSize: '0.8rem', marginBottom: '0.2rem' }}>
                            <strong>Synonyms:</strong> {item.synonyms.join(', ')}
                          </p>
                        )}
                        {item.antonyms && item.antonyms.length > 0 && (
                          <p style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                            <strong>Antonyms:</strong> {item.antonyms.join(', ')}
                          </p>
                        )}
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
                      Write, edit, and save your personal takeaways for this card:
                    </p>
                    <textarea
                      className="notes-area"
                      placeholder="Write your key takeaways here..."
                      value={progress.notes?.[activePassage.id] || ''}
                      onChange={(e) => handleNoteChange(e.target.value)}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.65rem', gap: '0.5rem' }}>
                      <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setNoteSavedToast(true)}
                      >
                        Save Note
                      </button>
                      {progress.notes?.[activePassage.id] && (
                        <button
                          type="button"
                          className="btn-secondary"
                          style={{ color: 'var(--danger)' }}
                          onClick={() => {
                            handleDeleteNote(activePassage.id);
                            setNoteSavedToast(false);
                          }}
                        >
                          Clear Note
                        </button>
                      )}
                    </div>
                    {noteSavedToast && (
                      <p style={{ color: 'var(--success)', fontSize: '0.83rem', fontWeight: 600, marginTop: '0.5rem' }}>
                        Note saved to your profile!
                      </p>
                    )}
                  </div>
                )}
              </aside>
            </div>
          </>
        )}
      </main>

      {authModal && (
        <div className="modal-backdrop" onClick={() => setAuthModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{authModal === 'register' ? 'Create Readora Account' : 'Welcome Back'}</h2>
              <button type="button" className="icon-btn" onClick={() => setAuthModal(null)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            {authError && <div className="error-banner">{authError}</div>}

            <form onSubmit={handleAuthSubmit}>
              {authModal === 'register' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="auth-name">Full Name</label>
                  <input
                    id="auth-name"
                    className="form-input"
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={authForm.name}
                    onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  />
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="auth-email">Email Address</label>
                <input
                  id="auth-email"
                  className="form-input"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={authForm.email}
                  onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="auth-password">Password</label>
                <input
                  id="auth-password"
                  className="form-input"
                  type="password"
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                />
              </div>

              {authModal === 'register' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="auth-goal">Reading Level Goal</label>
                  <select
                    id="auth-goal"
                    className="form-input"
                    value={authForm.readingGoal}
                    onChange={(e) => setAuthForm({ ...authForm, readingGoal: e.target.value })}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              )}

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '0.5rem' }}>
                {authModal === 'register' ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <p style={{ textAlign: 'center', fontSize: '0.86rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
              {authModal === 'register' ? 'Already have an account? ' : "Don't have an account? "}
              <button
                type="button"
                style={{ color: 'var(--primary)', fontWeight: 700 }}
                onClick={() => openAuthModal(authModal === 'register' ? 'login' : 'register')}
              >
                {authModal === 'register' ? 'Sign In' : 'Register'}
              </button>
            </p>
          </div>
        </div>
      )}

      {profileOpen && user && (
        <div className="modal-backdrop" onClick={() => setProfileOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Your Profile</h2>
              <button type="button" className="icon-btn" onClick={() => setProfileOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem', borderRadius: 10, background: 'var(--surface-muted)', marginBottom: '1rem', fontSize: '0.86rem', fontWeight: 600 }}>
              <span>{progress.xp} XP Earned</span>
              <span>{completedCount}/{PASSAGES.length} Passages Completed</span>
            </div>

            <form onSubmit={handleProfileSave}>
              <div className="form-group">
                <label className="form-label" htmlFor="prof-name">Display Name</label>
                <input
                  id="prof-name"
                  className="form-input"
                  type="text"
                  required
                  value={profileForm.name}
                  onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="prof-email">Email</label>
                <input id="prof-email" className="form-input" type="email" value={user.email} disabled />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="prof-goal">Reading Level Goal</label>
                <select
                  id="prof-goal"
                  className="form-input"
                  value={profileForm.readingGoal}
                  onChange={(e) => setProfileForm({ ...profileForm, readingGoal: e.target.value })}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="prof-bio">Learning Bio</label>
                <textarea
                  id="prof-bio"
                  className="form-input"
                  rows={3}
                  placeholder="What topics are you focusing on?"
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                />
              </div>

              {profileSaved && (
                <p style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '0.65rem' }}>
                  Profile updated successfully.
                </p>
              )}

              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1 }}>
                  Save Changes
                </button>
                <button type="button" className="btn-secondary" onClick={handleLogout}>
                  Log Out
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {certificateOpen && (
        <div className="modal-backdrop" onClick={() => setCertificateOpen(false)}>
          <div className="modal-card" style={{ maxWidth: 540, textAlign: 'center', border: '2px solid var(--primary)' }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="badge">Readora Official Certificate</span>
              <button type="button" className="icon-btn" onClick={() => setCertificateOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <Award size={44} color="#f59e0b" style={{ marginBottom: '0.5rem' }} />
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Certificate of Reading Mastery</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Awarded to
            </p>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.75rem' }}>
              {user ? user.name : 'Readora Learner'}
            </div>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
              For completing <strong>{completedCount}/{PASSAGES.length}</strong> reading comprehension
              passages with <strong>{progress.xp} XP</strong> and{' '}
              <strong>{overallAccuracy}%</strong> quiz accuracy.
            </p>
            <button type="button" className="btn-primary" onClick={() => window.print()}>
              Print / Save Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
