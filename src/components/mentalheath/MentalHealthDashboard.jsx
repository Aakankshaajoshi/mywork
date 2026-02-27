/* ================================================================
   MentalHealthDashboard.jsx — Premium Mental Health + AI Dashboard
   ================================================================
   Integrates useBehaviourAI detection engine with a rich, interactive
   mental health dashboard featuring mood tracking, breathing exercises,
   disability detection results, and wellness resources.
================================================================ */

import { useState, useEffect } from 'react'
import { useBehaviourAI } from '../../hooks/useBehaviourAI'
import BehaviourInsightPanel from './BehaviourInsightPanel'
import BreathingExercise from './BreathingExercise'
import './MentalHealthDashboard.css'

/* ── Static Data ─────────────────────────────────────────────── */
const MOODS = [
  { emoji: '😄', label: 'Great', value: 5, color: '#22c55e' },
  { emoji: '🙂', label: 'Good', value: 4, color: '#84cc16' },
  { emoji: '😐', label: 'Okay', value: 3, color: '#eab308' },
  { emoji: '😔', label: 'Low', value: 2, color: '#f97316' },
  { emoji: '😢', label: 'Bad', value: 1, color: '#ef4444' },
]

const WEEK_DATA = [
  { day: 'Mon', mood: 4, emoji: '🙂' },
  { day: 'Tue', mood: 3, emoji: '😐' },
  { day: 'Wed', mood: 5, emoji: '😄' },
  { day: 'Thu', mood: 2, emoji: '😔' },
  { day: 'Fri', mood: 4, emoji: '🙂' },
  { day: 'Sat', mood: 5, emoji: '😄' },
  { day: 'Sun', mood: 3, emoji: '😐' },
]

const RESOURCES = [
  {
    icon: '🧘', title: 'Meditation Guide',
    desc: '5-minute guided sessions for peace',
    bg: 'linear-gradient(135deg, rgba(168,85,247,0.1), rgba(139,92,246,0.05))',
  },
  {
    icon: '📖', title: 'Journaling Prompts',
    desc: 'Express your thoughts freely',
    bg: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(96,165,250,0.05))',
  },
  {
    icon: '🎵', title: 'Focus Sounds',
    desc: 'Lo-fi, rain, and nature soundscapes',
    bg: 'linear-gradient(135deg, rgba(34,197,94,0.1), rgba(74,222,128,0.05))',
  },
  {
    icon: '💬', title: 'Talk to a Counselor',
    desc: 'Connect with a professional anytime',
    bg: 'linear-gradient(135deg, rgba(244,63,94,0.1), rgba(251,113,133,0.05))',
  },
  {
    icon: '🏃', title: 'Movement Breaks',
    desc: 'Quick stretches to recharge',
    bg: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(251,191,36,0.05))',
  },
  {
    icon: '😴', title: 'Sleep Hygiene',
    desc: 'Tips for better rest & recovery',
    bg: 'linear-gradient(135deg, rgba(99,102,241,0.1), rgba(129,140,248,0.05))',
  },
]

const QUOTES = [
  '"Your mental health is a priority. Your happiness is essential." — Unknown',
  '"It\'s okay to not be okay — what matters is that you don\'t give up." — Unknown',
  '"Self-care is how you take your power back." — Lalah Delia',
  '"You don\'t have to control your thoughts. You just have to stop letting them control you." — Dan Millman',
]

/* ================================================================
   COMPONENT
================================================================ */
export default function MentalHealthDashboard() {
  /* ── AI Integration ────────────────────────────────────────── */
  const { scores, latched } = useBehaviourAI()

  /* ── Mood State ────────────────────────────────────────────── */
  const [selectedMood, setSelectedMood] = useState(null)
  const [moodSubmitted, setMoodSubmitted] = useState(false)
  const [streak, setStreak] = useState(5) // mock streak

  /* ── Quote rotation ────────────────────────────────────────── */
  const [quoteIdx, setQuoteIdx] = useState(0)
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx(i => (i + 1) % QUOTES.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  /* ── Mood submit ───────────────────────────────────────────── */
  const handleMoodSubmit = () => {
    setMoodSubmitted(true)
    setStreak(s => s + 1)
  }

  /* ── Get the active detected conditions for the summary ──── */
  const detectedConditions = []
  if (latched.adhd) detectedConditions.push({ key: 'ADHD', icon: '🎯', color: '#3b82f6' })
  if (latched.dyslexia) detectedConditions.push({ key: 'Dyslexia', icon: '📖', color: '#22c55e' })
  if (latched.motor) detectedConditions.push({ key: 'Motor', icon: '🖱️', color: '#ef4444' })

  return (
    <div className="space-y-6">

      {/* ═══════ HERO BANNER ═══════ */}
      <div className="mh-hero">
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🌿</span>
            <div>
              <h2 className="text-2xl font-black tracking-tight">
                Mental Health & Wellness
              </h2>
              <p className="text-white/70 text-sm">
                Your personalised well-being companion
              </p>
            </div>
          </div>
          <p className="text-white/50 text-sm italic leading-relaxed max-w-xl mt-2" key={quoteIdx}>
            {QUOTES[quoteIdx]}
          </p>

          {/* AI Status badge */}
          <div className="flex items-center gap-3 mt-4 flex-wrap">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80 text-xs font-bold backdrop-blur-sm">
              <span className="mh-pulse" style={{ background: scores ? '#22c55e' : '#facc15' }} />
              {scores ? '🤖 AI Monitoring Active' : '🤖 AI Engine Warming Up'}
            </div>

            {detectedConditions.length > 0 && (
              <div className="flex items-center gap-2">
                {detectedConditions.map(c => (
                  <span
                    key={c.key}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold text-white bg-white/15 backdrop-blur-sm"
                  >
                    {c.icon} {c.key} Detected
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ═══════ AI DISABILITY DETECTION RESULTS ═══════ */}
      <div className="mh-glass p-6">
        <BehaviourInsightPanel scores={scores} latched={latched} />
      </div>

      {/* ═══════ TWO-COLUMN: MOOD + BREATHING ═══════ */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* ── Mood Check-in ──────────────────────────────────── */}
        <div className="mh-glass p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="mh-section-title">
              <span>💛</span> Daily Mood Check-in
            </h3>
            <span className="text-xs font-bold text-amber-500 bg-amber-50 px-3 py-1 rounded-full">
              🔥 {streak}-day streak
            </span>
          </div>

          <p className="text-sm text-gray-500 mb-4">How are you feeling today?</p>

          <div className="flex justify-center gap-3 flex-wrap">
            {MOODS.map(m => (
              <button
                key={m.value}
                onClick={() => { setSelectedMood(m.value); setMoodSubmitted(false); }}
                className={`mh-mood-btn ${selectedMood === m.value ? 'selected' : ''}`}
              >
                <span className="text-3xl">{m.emoji}</span>
                <span className="text-xs font-semibold text-gray-500">{m.label}</span>
              </button>
            ))}
          </div>

          {selectedMood && !moodSubmitted && (
            <div className="mt-5 text-center">
              <button
                onClick={handleMoodSubmit}
                className="px-8 py-2.5 rounded-2xl text-sm font-bold text-white
                           bg-gradient-to-r from-purple-500 to-indigo-500
                           hover:from-purple-600 hover:to-indigo-600
                           shadow-lg shadow-purple-500/20 transition-all
                           hover:-translate-y-0.5 active:translate-y-0"
              >
                Log Mood ✨
              </button>
            </div>
          )}

          {moodSubmitted && (
            <div className="mt-4 text-center">
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-green-50 text-green-600 text-sm font-bold">
                ✅ Mood logged! Keep it up 💪
              </span>
            </div>
          )}
        </div>

        {/* ── Breathing Exercise ─────────────────────────────── */}
        <div className="mh-glass p-6">
          <h3 className="mh-section-title mb-4">
            <span>🌬️</span> Breathing Exercise
          </h3>
          <p className="text-sm text-gray-500 mb-3">
            4-7-8 technique to calm your nervous system
          </p>
          <BreathingExercise />
        </div>
      </div>

      {/* ═══════ WEEKLY MOOD CHART ═══════ */}
      <div className="mh-glass p-6">
        <h3 className="mh-section-title mb-5">
          <span>📊</span> This Week's Mood
        </h3>
        <div className="flex items-end gap-3 h-36">
          {WEEK_DATA.map(d => {
            const barGradients = [
              'linear-gradient(to top, #e9d5ff, #c084fc)',
              'linear-gradient(to top, #c4b5fd, #a78bfa)',
              'linear-gradient(to top, #a5b4fc, #818cf8)',
              'linear-gradient(to top, #93c5fd, #60a5fa)',
              'linear-gradient(to top, #ddd6fe, #a78bfa)',
            ]
            return (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-base">{d.emoji}</span>
                <div
                  className="mh-bar w-full"
                  data-val={`${d.mood}/5`}
                  style={{
                    height: `${(d.mood / 5) * 100}px`,
                    background: barGradients[d.mood - 1] || barGradients[0],
                  }}
                />
                <span className="text-xs font-semibold text-gray-400">{d.day}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* ═══════ DETECTION SUMMARY (if any detected) ═══════ */}
      {detectedConditions.length > 0 && (
        <div className="mh-glass p-6" style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.75), rgba(238,242,255,0.6))',
        }}>
          <h3 className="mh-section-title mb-4">
            <span>📋</span> Your Accessibility Profile
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Based on AI analysis of your interaction patterns, we've detected the following and activated assistance automatically.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {detectedConditions.map(c => (
              <div
                key={c.key}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all hover:scale-[1.02]"
                style={{
                  background: `${c.color}08`,
                  borderColor: `${c.color}25`,
                }}
              >
                <span className="text-2xl">{c.icon}</span>
                <div>
                  <p className="font-bold text-sm text-gray-800">{c.key}</p>
                  <p className="text-xs text-gray-500">
                    {Math.round((scores?.[c.key.toLowerCase()]?.probability ?? 0) * 100)}% confidence · Assisted
                  </p>
                </div>
                <span
                  className="ml-auto text-xs font-bold px-2 py-1 rounded-full"
                  style={{ background: `${c.color}15`, color: c.color }}
                >
                  Active ✓
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ═══════ WELLNESS RESOURCES ═══════ */}
      <div className="mh-glass p-6">
        <h3 className="mh-section-title mb-4">
          <span>🌈</span> Wellness Resources
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {RESOURCES.map(r => (
            <div key={r.title} className="mh-resource" style={{ background: r.bg }}>
              <div className="mh-resource-icon" style={{
                background: r.bg,
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}>
                {r.icon}
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-sm text-gray-800 truncate">{r.title}</h4>
                <p className="text-xs text-gray-500 mt-0.5">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══════ FOOTER ═══════ */}
      <div className="text-center py-4">
        <p className="text-xs text-gray-400">
          🌟 Remember: It's okay to ask for help. You're not alone.
        </p>
      </div>
    </div>
  )
}