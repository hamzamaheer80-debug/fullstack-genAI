import React, { useState, useEffect, useId } from 'react'
import '../style/interview.scss'
import { useInterview } from '../hooks/useinterview.js'
import { useParams, Link } from 'react-router'
import LogoutButton from '../../auth/components/LogoutButton'



const NAV_ITEMS = [
    { id: 'technical', label: 'Technical Questions', icon: (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>) },
    { id: 'behavioral', label: 'Behavioral Questions', icon: (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21l4-4 4 4" /><line x1="7" y1="9" x2="17" y2="9" /><line x1="7" y1="12.5" x2="13" y2="12.5" /></svg>) },
    { id: 'roadmap', label: 'Road Map', icon: (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 2.5 20h19z" /><path d="M12 10v10" /></svg>) },
]

// ── Sub-components ────────────────────────────────────────────────────────────
const QuestionCard = ({ item, index }) => {
    const [ open, setOpen ] = useState(false)
    const bodyId = useId()
    return (
        <div className={`q-card ${open ? 'q-card--open' : ''}`}>
            <h3 className='q-card__heading'>
                <button
                    type='button'
                    className='q-card__header'
                    aria-expanded={open}
                    aria-controls={bodyId}
                    onClick={() => setOpen(o => !o)}>
                    <span className='q-card__index'>Q{index + 1}</span>
                    <span className='q-card__question'>{item.question}</span>
                    <span className='q-card__chevron' aria-hidden="true">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9" /></svg>
                    </span>
                </button>
            </h3>
            {open && (
                <div className='q-card__body' id={bodyId}>
                    <div className='q-card__section'>
                        <span className='q-card__tag q-card__tag--intention'>Intention</span>
                        <p>{item.intention}</p>
                    </div>
                    <div className='q-card__section'>
                        <span className='q-card__tag q-card__tag--answer'>Model Answer</span>
                        <p>{item.answer}</p>
                    </div>
                </div>
            )}
        </div>
    )
}

const RoadMapDay = ({ day }) => (
    <div className='roadmap-day'>
        <div className='roadmap-day__header'>
            <span className='roadmap-day__badge'>Day {day.day}</span>
            <h3 className='roadmap-day__focus'>{day.focus}</h3>
        </div>
        <ul className='roadmap-day__tasks'>
            {day.tasks.map((task, i) => (
                <li key={i}>
                    <span className='roadmap-day__bullet' aria-hidden="true" />
                    {task}
                </li>
            ))}
        </ul>
    </div>
)

// ── Main Component ────────────────────────────────────────────────────────────
const Interview = () => {
    const [ activeNav, setActiveNav ] = useState('technical')
    const { report, loading, getResumePdf } = useInterview()
    const { interviewId } = useParams()

    // page title for the browser tab / SEO
    useEffect(() => {
        if (report?.title) document.title = `${report.title} | clever`
        return () => { document.title = "clever | AI Interview Planner & ATS Resume Builder" }
    }, [ report?.title ])


    if (loading || !report) {
        return (
            <main className='loading-screen' aria-busy="true">
                <h1>Loading your interview plan...</h1>
            </main>
        )
    }

    const scoreColor =
        report.matchScore >= 80 ? 'score--high' :
            report.matchScore >= 60 ? 'score--mid' : 'score--low'

    const score = Math.max(0, Math.min(100, Number(report.matchScore) || 0))
    const matchLabel =
        score >= 80 ? 'Strong match for this role' :
            score >= 60 ? 'Good match, a few gaps to cover' :
                score >= 40 ? 'Partial match, prepare the gaps' : 'Low match for this role'
    const activeLabel = NAV_ITEMS.find(n => n.id === activeNav)?.label


    return (
        <div className='interview-page'>
            <h1 className='sr-only'>{report.title || 'Interview plan'}</h1>
            <div className='interview-layout'>

                {/* ── Left Nav ── */}
                <nav className='interview-nav' aria-label='Report sections'>
                    <div className="nav-content">
                        <Link to='/' className='interview-nav__back'>
                            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6" /></svg>
                            All plans
                        </Link>
                        <p className='interview-nav__label'>Sections</p>
                        {NAV_ITEMS.map(item => (
                            <button
                                type='button'
                                key={item.id}
                                aria-current={activeNav === item.id ? 'true' : undefined}
                                className={`interview-nav__item ${activeNav === item.id ? 'interview-nav__item--active' : ''}`}
                                onClick={() => setActiveNav(item.id)}
                            >
                                <span className='interview-nav__icon'>{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>
                    <div className='interview-nav__actions'>
                    <button
                        type='button'
                        onClick={() => { getResumePdf(interviewId) }}
                        className='button primary-button interview-nav__download' >
                        <svg aria-hidden="true" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" /></svg>
                        Download Resume
                    </button>
                    <LogoutButton className='interview-nav__logout' />
                    </div>
                </nav>

                {/* ── Center Content ── */}
                <main className='interview-content' aria-label={activeLabel}>
                    {activeNav === 'technical' && (
                        <section>
                            <div className='content-header'>
                                <h2>Technical Questions</h2>
                                <span className='content-header__count'>{report.technicalQuestions.length} questions</span>
                            </div>
                            <div className='q-list'>
                                {report.technicalQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'behavioral' && (
                        <section>
                            <div className='content-header'>
                                <h2>Behavioral Questions</h2>
                                <span className='content-header__count'>{report.behavioralQuestions.length} questions</span>
                            </div>
                            <div className='q-list'>
                                {report.behavioralQuestions.map((q, i) => (
                                    <QuestionCard key={i} item={q} index={i} />
                                ))}
                            </div>
                        </section>
                    )}

                    {activeNav === 'roadmap' && (
                        <section>
                            <div className='content-header'>
                                <h2>Preparation Road Map</h2>
                                <span className='content-header__count'>{report.preparationPlan.length}-day plan</span>
                            </div>
                            <div className='roadmap-list'>
                                {report.preparationPlan.map((day) => (
                                    <RoadMapDay key={day.day} day={day} />
                                ))}
                            </div>
                        </section>
                    )}
                </main>

                {/* ── Right Sidebar ── */}
                <aside className='interview-sidebar' aria-label='Match summary'>

                    {/* Match Score */}
                    <div className='match-score'>
                        <h2 className='match-score__label'>Match Score</h2>
                        <div
                            className={`match-score__ring ${scoreColor}`}
                            style={{ '--score': score }}
                            role="img"
                            aria-label={`Match score ${score} percent`}>
                            <span className='match-score__value'>{report.matchScore}</span>
                            <span className='match-score__pct'>%</span>
                        </div>
                        <p className='match-score__sub'>{matchLabel}</p>
                    </div>

                    <div className='sidebar-divider' />

                    {/* Skill Gaps */}
                    <div className='skill-gaps'>
                        <h2 className='skill-gaps__label'>Skill Gaps</h2>
                        <ul className='skill-gaps__list'>
                            {report.skillGaps.map((gap, i) => (
                                <li key={i} className={`skill-tag skill-tag--${gap.severity}`}>
                                    {gap.skill}
                                    <span className='sr-only'> ({gap.severity} severity)</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </aside>
            </div>
        </div>
    )
}

export default Interview
