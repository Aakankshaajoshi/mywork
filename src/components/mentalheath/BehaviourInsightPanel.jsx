/* ================================================================
   BehaviourInsightPanel.jsx — Live AI Disability Detection Dashboard
   ================================================================
   Displays real-time ADHD, Dyslexia, and Motor disability detection
   results from useBehaviourAI with animated circular progress rings,
   signal breakdowns, tips, and detection badges.
================================================================ */

import { useState } from 'react'

const CONDITIONS = [
    {
        key: 'adhd',
        label: 'ADHD',
        icon: '🎯',
        color: '#3b82f6',
        colorLight: 'rgba(59,130,246,0.1)',
        gradient: 'linear-gradient(135deg, #3b82f6, #60a5fa)',
        threshold: 0.52,
        description: 'Attention & focus patterns',
        tips: [
            '💡 Try the Pomodoro technique — 25 min focus, 5 min break',
            '🎵 Use ambient noise or lo-fi music to stay focused',
            '📝 Break large tasks into smaller, manageable chunks',
        ],
        signalLabels: {
            scrollSpeed: 'Scroll Speed',
            scrollReversals: 'Scroll Reversals',
            mouseFrenzy: 'Mouse Frenzy',
            clickRate: 'Click Rate',
            tabSwitches: 'Tab Switches',
            idleInterrupts: 'Idle Interrupts',
            readingPace: 'Reading Pace',
            keyburstRate: 'Key Burst Rate',
        },
    },
    {
        key: 'dyslexia',
        label: 'Dyslexia',
        icon: '📖',
        color: '#22c55e',
        colorLight: 'rgba(34,197,94,0.1)',
        gradient: 'linear-gradient(135deg, #22c55e, #4ade80)',
        threshold: 0.46,
        description: 'Reading & text processing patterns',
        tips: [
            '📖 Enable dyslexia-friendly font in Accessibility Hub',
            '🔊 Try the Narrator feature for audio-assisted reading',
            '🟡 Use the colour overlay to reduce visual stress',
        ],
        signalLabels: {
            slowReRead: 'Slow Re-reading',
            hoverDwell: 'Hover Dwell Time',
            backspaceRatio: 'Backspace Ratio',
            slowReadingPace: 'Slow Reading',
            lineTraceMouse: 'Line Trace Mouse',
            reReadCluster: 'Re-read Clusters',
        },
    },
    {
        key: 'motor',
        label: 'Motor',
        icon: '🖱️',
        color: '#ef4444',
        colorLight: 'rgba(239,68,68,0.1)',
        gradient: 'linear-gradient(135deg, #ef4444, #f87171)',
        threshold: 0.44,
        description: 'Motor control & precision patterns',
        tips: [
            '🖱️ Enable Motor Assist for click-magnet targets',
            '⌨️ Use keyboard shortcuts instead of mouse clicks',
            '🔍 Increase target sizes via Accessibility Hub',
        ],
        signalLabels: {
            mouseJitter: 'Mouse Jitter',
            missClickRate: 'Miss-Click Rate',
            cursorArcSize: 'Cursor Arc Size',
            keyHoldDuration: 'Key Hold Duration',
            slowCursor: 'Slow Cursor',
            dragAbandonment: 'Drag Abandonment',
        },
    },
]

/* ── Circular Progress Ring ──────────────────────────────────── */
function ProgressRing({ probability, color, size = 100 }) {
    const strokeWidth = 6
    const radius = (size - strokeWidth) / 2
    const circumference = 2 * Math.PI * radius
    const offset = circumference - probability * circumference
    const pct = Math.round(probability * 100)

    return (
        <svg width={size} height={size} className="block -rotate-90">
            <circle
                cx={size / 2} cy={size / 2} r={radius}
                className="mh-ring-track"
                strokeWidth={strokeWidth}
            />
            <circle
                cx={size / 2} cy={size / 2} r={radius}
                className="mh-ring-fill"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                style={{ color }}
            />
            <text
                x={size / 2} y={size / 2}
                textAnchor="middle" dominantBaseline="central"
                className="rotate-90 origin-center"
                style={{ fontSize: size > 80 ? 22 : 16, fontWeight: 800, fill: color }}
            >
                {pct}%
            </text>
        </svg>
    )
}

/* ── Signal Breakdown Row ────────────────────────────────────── */
function SignalRow({ label, value, color }) {
    return (
        <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 w-28 flex-shrink-0 truncate">{label}</span>
            <div className="mh-signal-bar flex-1">
                <div
                    className="mh-signal-fill"
                    style={{ width: `${Math.round(value * 100)}%`, background: color }}
                />
            </div>
            <span className="text-xs font-bold w-10 text-right" style={{ color }}>
                {Math.round(value * 100)}%
            </span>
        </div>
    )
}

/* ── Condition Card ──────────────────────────────────────────── */
function ConditionCard({ condition, data, latched }) {
    const [expanded, setExpanded] = useState(false)
    const prob = data?.probability ?? 0
    const signals = data?.signals ?? {}
    const isDetected = latched?.[condition.key] || prob >= condition.threshold

    return (
        <div className={`mh-disability-card ${condition.key}`}>
            {/* Header */}
            <div className="flex items-start gap-4">
                <ProgressRing probability={prob} color={condition.color} size={88} />
                <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{condition.icon}</span>
                        <h4 className="font-extrabold text-gray-800 text-base">{condition.label}</h4>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{condition.description}</p>

                    {/* Status badge */}
                    {isDetected ? (
                        <span
                            className="mh-detect-badge detected"
                            style={{ background: condition.colorLight, color: condition.color }}
                        >
                            <span className="mh-pulse" style={{ background: condition.color }} />
                            Detected — Assistance Active
                        </span>
                    ) : (
                        <span className="mh-detect-badge" style={{ background: '#f3f4f6', color: '#6b7280' }}>
                            <span className="w-2 h-2 rounded-full bg-gray-400" />
                            Monitoring…
                        </span>
                    )}
                </div>
            </div>

            {/* Expand toggle */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="mt-3 text-xs font-bold flex items-center gap-1 transition-colors"
                style={{ color: condition.color }}
            >
                {expanded ? '▾ Hide' : '▸ Show'} signal breakdown
            </button>

            {/* Signals detail */}
            {expanded && (
                <div className="mt-3 space-y-2 pt-3 border-t border-gray-100">
                    {Object.entries(condition.signalLabels).map(([key, label]) => (
                        <SignalRow
                            key={key}
                            label={label}
                            value={signals[key] ?? 0}
                            color={condition.color}
                        />
                    ))}

                    {/* Tips */}
                    {isDetected && (
                        <div className="mt-4 space-y-2">
                            <p className="text-[10px] font-black tracking-widest uppercase text-gray-400">
                                Recommended for you
                            </p>
                            {condition.tips.map((tip, i) => (
                                <div
                                    key={i}
                                    className="mh-tip"
                                    style={{ background: condition.colorLight }}
                                >
                                    <span className="text-sm flex-shrink-0">{tip.slice(0, 2)}</span>
                                    <span className="text-gray-600">{tip.slice(2)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

/* ================================================================
   MAIN EXPORT
================================================================ */
export default function BehaviourInsightPanel({ scores, latched }) {
    const hasData = scores !== null

    return (
        <div className="space-y-4">
            {/* Header row with overall status */}
            <div className="flex items-center justify-between mb-1">
                <h3 className="mh-section-title">
                    <span>🤖</span> AI Disability Detection
                </h3>
                <div className="flex items-center gap-2 text-xs font-bold">
                    <span
                        className="mh-pulse"
                        style={{ background: hasData ? '#22c55e' : '#d1d5db' }}
                    />
                    <span className={hasData ? 'text-emerald-600' : 'text-gray-400'}>
                        {hasData ? 'Live Monitoring' : 'Warming up…'}
                    </span>
                </div>
            </div>

            {/* 3 Condition Cards */}
            {!hasData ? (
                <div className="text-center py-10">
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-50 text-indigo-600 text-sm font-semibold">
                        <span className="animate-spin text-base">⏳</span>
                        AI engine warming up — analysing your behaviour patterns…
                    </div>
                    <p className="text-xs text-gray-400 mt-3">
                        Results will appear within 20 seconds of interaction
                    </p>
                </div>
            ) : (
                <div className="grid gap-4">
                    {CONDITIONS.map(c => (
                        <ConditionCard
                            key={c.key}
                            condition={c}
                            data={scores[c.key]}
                            latched={latched}
                        />
                    ))}
                </div>
            )}
        </div>
    )
}
