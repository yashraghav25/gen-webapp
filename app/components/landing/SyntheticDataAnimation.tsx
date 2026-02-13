"use client"
import { useState, useEffect } from 'react';
import './SyntheticDataAnimation.css';

interface RowData {
  [key: string]: string;
}

interface HighlightData {
  title: string;
  details: string[];
}

interface StatsData {
  label: string;
  value: string;
}

interface BadgeData {
  title: string;
  items?: string[];
  subtitle?: string;
}

interface BreakingCaseData {
  title: string;
  details: string[];
  weakModel: string;
  strongModel: string;
}

interface ScenarioData {
  title: string;
  details?: string[];
  metrics?: {
    label: string;
    value: string;
    trend: 'up' | 'down';
  }[];
}

interface ResultData {
  type: 'edgeCase' | 'stress' | 'realistic' | 'adversarial' | 'worstCase';
  rows?: RowData[];
  highlight?: HighlightData;
  stats?: StatsData[];
  scenario?: ScenarioData;
  badge?: BadgeData;
  breakingCase?: BreakingCaseData;
}

interface PromptData {
  id: number;
  prompt: string;
  processingElements: string[];
  resultData: ResultData;
  visualTouch: string;
}

import Image from 'next/image';

// --- Icons (SVGs) ---
const Icons = {
  Lightning: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#5372FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
  ),
  Shield: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  ),
  Lock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
  ),
  AlertTriangle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
  ),
  Brain: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#5372FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.5A2.5 2.5 0 0 1 5.2 2H9.5z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.5A2.5 2.5 0 0 0 19.2 2H14.5z"/></svg>
  ),
  Pin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#5372FF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
  ),
  CheckCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  ),
  XCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
  ),
  ArrowUp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>
  ),
  TrendingUp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
  ),
  TrendingDown: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>
  ),
};

const prompts: PromptData[] = [
  {
    id: 1,
    prompt: "Generate rare edge cases that almost never happen in real data",
    processingElements: ["Probability Filter", "Scanning", "Rare Events"],
    resultData: {
      type: "edgeCase",
      rows: [
        { user_id: "98127", transaction_amt: "$0.01", location: "Antarctica", device: "Smart TV", anomaly_flag: "TRUE" },
        { user_id: "55601", transaction_amt: "$999,999.99", location: "Remote Island", device: "Nokia 3310", anomaly_flag: "TRUE" }
      ],
      highlight: {
        title: "Edge Case Found",
        details: ["Customer transaction from Antarctica", "Payment via Smart TV", "Amount: $0.01", "Currency conversion glitch probability: 0.0002%"]
      }
    },
    visualTouch: "antarctica"
  },
  {
    id: 2,
    prompt: "Generate extreme scenarios to test system failure and safety",
    processingElements: ["Stress Test Mode", "Load Meter", "Warning"],
    resultData: {
      type: "stress",
      stats: [
        { label: "Requests per second", value: "3,200,000" },
        { label: "Simulated bot traffic", value: "97%" },
        { label: "Database overload", value: "DETECTED" }
      ],
      scenario: {
        title: "Extreme Scenario Generated",
        details: ["1 million users attempt login in 2 seconds", "Payment gateway returns partial success", "Duplicate invoices created"]
      }
    },
    visualTouch: "stress"
  },
  {
    id: 3,
    prompt: "Generate millions of realistic cases without using real customer data",
    processingElements: ["Synthetic Population", "Replicating", "Building"],
    resultData: {
      type: "realistic",
      rows: [
        { customer_id: "SYN-00001", age: "29", income: "$48,000", region: "India-North", purchase_freq: "12" },
        { customer_id: "SYN-00002", age: "42", income: "$91,000", region: "USA-West", purchase_freq: "5" },
        { customer_id: "SYN-00003", age: "35", income: "$67,000", region: "EU-Central", purchase_freq: "8" }
      ],
      badge: {
        title: "No real customer data used",
        items: ["statistically realistic", "pattern-consistent", "GDPR safe"]
      }
    },
    visualTouch: "privacy"
  },
  {
    id: 4,
    prompt: "Generate hard-to-find situations that break weak models",
    processingElements: ["Adversarial Generator", "Pattern Analysis", "Model Testing"],
    resultData: {
      type: "adversarial",
      rows: [
        { timestamp: "2026-02-13 10:00:00", user_action: "purchase", session_id: "NULL", device: "mobile", expected_label: "fraud" }
      ],
      breakingCase: {
        title: "Model Breaking Case",
        details: ["Session ID missing but purchase succeeded", "User performed 300 actions in 2 seconds", "Device fingerprint inconsistent"],
        weakModel: "FAILED",
        strongModel: "PASSED"
      }
    },
    visualTouch: "modelBreak"
  },
  {
    id: 5,
    prompt: "Generate safe synthetic data to test worst-case business outcomes",
    processingElements: ["Business Risk Simulator", "Crisis Mode", "Timeline"],
    resultData: {
      type: "worstCase",
      scenario: {
        title: "Worst-Case Synthetic Scenario",
        metrics: [
          { label: "Demand spike", value: "+800%", trend: "up" },
          { label: "Inventory shortage", value: "-65%", trend: "down" },
          { label: "Customer churn risk", value: "+40%", trend: "up" },
          { label: "Payment failure rate", value: "22%", trend: "up" }
        ]
      },
      badge: {
        title: "Safe Synthetic Data",
        subtitle: "No exposure of real customer info"
      }
    },
    visualTouch: "crisis"
  }
];

const BarChart = ({ values, colors }: { values: number[]; colors: string[] }) => (
  <div className="bar-chart">
    {values.map((val, idx) => (
      <div key={idx} className="bar-wrapper">
        <div className="bar-container">
          <div className="bar" style={{ height: `${val}%`, backgroundColor: colors[idx] || '#00ffff', animationDelay: `${idx * 0.1}s` }} />
        </div>
      </div>
    ))}
  </div>
);

const LineChart = ({ dataPoints }: { dataPoints: number[] }) => {
  const maxVal = Math.max(...dataPoints);
  const points = dataPoints.map((val, idx) => `${(idx / (dataPoints.length - 1)) * 100},${100 - (val / maxVal) * 90}`).join(' ');
  return (
    <svg className="line-chart" viewBox="0 0 100 40" preserveAspectRatio="none">
      <polyline points={points} className="line-plot" />
      {dataPoints.map((val, idx) => (
        <circle key={idx} cx={(idx / (dataPoints.length - 1)) * 100} cy={100 - (val / maxVal) * 90} r="1.5" className="plot-point" style={{ animationDelay: `${idx * 0.05}s` }} />
      ))}
    </svg>
  );
};

const HeatmapGrid = ({ rows, cols }: { rows: number; cols: number }) => (
  <div className="heatmap-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
    {[...Array(rows * cols)].map((_, idx) => (
      <div key={idx} className="heatmap-cell" style={{ animationDelay: `${(idx % 5) * 0.05}s` }} />
    ))}
  </div>
);

const SyntheticDataAnimation = () => {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [phase, setPhase] = useState<'typing' | 'expanding' | 'processing' | 'result' | 'collapsing'>('typing');
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [counter, setCounter] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const currentPrompt = prompts[currentPromptIndex];

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (phase === 'typing') {
      if (typedText.length < currentPrompt.prompt.length) {
        timeout = setTimeout(() => {
          setTypedText(currentPrompt.prompt.slice(0, typedText.length + 1));
        }, 40);
      } else {
        timeout = setTimeout(() => {
          setPhase('expanding');
          setIsExpanded(true);
        }, 800);
      }
    } else if (phase === 'expanding') {
      timeout = setTimeout(() => {
        setPhase('processing');
        setCounter(0);
      }, 800);
    } else if (phase === 'processing') {
      if (counter < 100) {
        timeout = setTimeout(() => {
          setCounter((prev) => prev + 1.5);
        }, 25);
      } else {
        timeout = setTimeout(() => {
          setPhase('result');
        }, 500);
      }
    } else if (phase === 'result') {
      timeout = setTimeout(() => {
        setPhase('collapsing');
        setIsExpanded(false);
      }, 6000);
    } else if (phase === 'collapsing') {
      timeout = setTimeout(() => {
        setTypedText('');
        setCurrentPromptIndex((prev) => (prev + 1) % prompts.length);
        setPhase('typing');
      }, 1000);
    }

    return () => clearTimeout(timeout);
  }, [phase, typedText, currentPrompt, counter, currentPromptIndex]);

  const BarChart = ({ values, colors }: { values: number[]; colors: string[] }) => (
    <div className="bar-chart">
      {values.map((val, idx) => (
        <div key={idx} className="bar-wrapper">
          <div className="bar-container">
            <div className="bar" style={{ height: `${val}%`, backgroundColor: colors[idx] || '#00ffff', animationDelay: `${idx * 0.1}s` }} />
          </div>
        </div>
      ))}
    </div>
  );

  const LineChart = ({ dataPoints }: { dataPoints: number[] }) => {
    const maxVal = Math.max(...dataPoints);
    const points = dataPoints.map((val, idx) => `${(idx / (dataPoints.length - 1)) * 100},${100 - (val / maxVal) * 90}`).join(' ');
    return (
      <svg className="line-chart" viewBox="0 0 100 40" preserveAspectRatio="none">
        <polyline points={points} className="line-plot" />
        {dataPoints.map((val, idx) => (
          <circle key={idx} cx={(idx / (dataPoints.length - 1)) * 100} cy={100 - (val / maxVal) * 90} r="1.5" className="plot-point" style={{ animationDelay: `${idx * 0.05}s` }} />
        ))}
      </svg>
    );
  };

  const HeatmapGrid = ({ rows, cols }: { rows: number; cols: number }) => (
    <div className="heatmap-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {[...Array(rows * cols)].map((_, idx) => (
        <div key={idx} className="heatmap-cell" style={{ animationDelay: `${(idx % 5) * 0.05}s` }} />
      ))}
    </div>
  );

  return (
    <div className={`synthetic-data-container ${isExpanded ? 'expanded' : 'slim'}`}>
      <div className="background-grid"></div>
      <div className="data-particles">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`
          }} />
        ))}
      </div>

      <div className="content-wrapper">
        <div className={`input-area ${isExpanded ? 'expanded-input' : 'slim-input'}`}>
          <div className="input-icon">
            {phase === 'processing' ? <Icons.Lightning /> : <Icons.Search />}
          </div>
          <div className="input-text-container">
            <span className="typed-text">{typedText}</span>
            {phase === 'typing' && showCursor && <span className="cursor">|</span>}
          </div>
          <div className={`input-action ${typedText.length > 0 ? 'active' : ''}`}>
            <div className="send-button"><Icons.ArrowUp /></div>
          </div>
        </div>

        <div className={`dashboard-content ${isExpanded ? 'visible' : 'hidden'}`}>
          <div className="panel-header">
            <div className="flex items-center gap-3">
               <div className="relative w-6 h-6">
                 <Image src="/genuity-logo.png" alt="Genuity" fill className="object-contain" />
               </div>
               <span className="font-semibold text-white tracking-wide text-sm">Genuity Synth</span>
            </div>
            <div className="console-status">
              <span className={`status-dot ${phase === 'processing' ? 'processing' : phase === 'result' ? 'success' : ''}`} />
              <span className="status-text">
                {phase === 'expanding' && 'Initializing...'}
                {phase === 'processing' && 'Generating...'}
                {phase === 'result' && 'Complete'}
              </span>
            </div>
          </div>

          {phase === 'processing' && (
            <div className="processing-view">
              <div className="processing-center">
                <div className="ai-loader">
                  <div className="spinner"></div>
                  <div className="brain-icon"><Icons.Brain /></div>
                </div>
                <div className="generating-text">Synthesizing Data...</div>
                <div className="progress-container">
                  <div className="progress-bar-fill" style={{ width: `${counter}%` }} />
                </div>
                <div className="process-steps">
                  {currentPrompt.processingElements.map((element, idx) => (
                    <span key={idx} className="step-tag" style={{ animationDelay: `${idx * 0.1}s` }}>
                      {element}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {phase === 'result' && (
            <div className="result-view">
              {currentPrompt.resultData.type === 'edgeCase' && (
                <div className="result-grid">
                  <div className="result-left">
                    <h3>Probability Distribution</h3>
                    <div className="probability-chart">
                      <div className="prob-bar" style={{ height: '85%' }}><span>Normal Cases (99.99%)</span></div>
                      <div className="prob-bar rare" style={{ height: '5%' }}><span>Rare (0.01%)</span></div>
                    </div>
                  </div>
                  <div className="result-right">
                    <div className="highlight-card">
                      <div className="flex items-center gap-2 mb-2">
                        <Icons.Pin />
                        <h4>{currentPrompt.resultData.highlight?.title}</h4>
                      </div>
                      <ul className="detail-list">
                        {currentPrompt.resultData.highlight?.details.map((d, i) => (
                          <li key={i}><span className="bullet"><Icons.Lightning /></span>{d}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="data-table">
                      <table>
                        <thead>
                          <tr>
                            <th>User ID</th>
                            <th>Amount</th>
                            <th>Anomaly</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentPrompt.resultData.rows?.map((row, i) => (
                            <tr key={i} className="anomaly-row">
                              <td>{row.user_id}</td>
                              <td>{row.transaction_amt}</td>
                              <td><span className="badge-alert">{row.anomaly_flag}</span></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {currentPrompt.resultData.type === 'stress' && (
                <div className="result-grid">
                  <div className="result-left">
                    <h3>Traffic Simulation</h3>
                    <LineChart dataPoints={[10, 25, 45, 70, 95, 80, 60, 40]} />
                    <div className="metric-label">Requests/sec Timeline</div>
                  </div>
                  <div className="result-right">
                    <h3>System Impact</h3>
                    <div className="stress-stats">
                      {currentPrompt.resultData.stats?.map((stat, i) => (
                        <div key={i} className="stat-card alert-stat">
                          <div className="stat-label">{stat.label}</div>
                          <div className="stat-value alert">{stat.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="alert-box">
                      <div className="flex items-center gap-2 mb-2">
                         <Icons.AlertTriangle />
                         <h4>{currentPrompt.resultData.scenario?.title}</h4>
                      </div>
                      <ul className="detail-list">
                        {currentPrompt.resultData.scenario?.details?.map((d, i) => (
                          <li key={i}><span className="bullet"><Icons.AlertTriangle /></span>{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {currentPrompt.resultData.type === 'realistic' && (
                <div className="result-grid">
                  <div className="result-left">
                    <h3>Population Distribution</h3>
                    <HeatmapGrid rows={4} cols={5} />
                    <div className="metric-label">5M+ Synthetic Records</div>
                  </div>
                  <div className="result-right">
                    <div className="data-table">
                      <table>
                        <thead>
                          <tr>
                            <th>Customer ID</th>
                            <th>Age</th>
                            <th>Income</th>
                            <th>Region</th>
                          </tr>
                        </thead>
                        <tbody>
                          {currentPrompt.resultData.rows?.slice(0, 3).map((row, i) => (
                            <tr key={i}>
                              <td>{row.customer_id}</td>
                              <td>{row.age}</td>
                              <td>{row.income}</td>
                              <td>{row.region}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="privacy-badge">
                      <div className="badge-icon flex justify-center"><Icons.Lock /></div>
                      <h4>{currentPrompt.resultData.badge?.title}</h4>
                      <ul className="badge-items">
                        {currentPrompt.resultData.badge?.items?.map((item, i) => (
                          <li key={i} className="flex items-center gap-2 justify-center"><Icons.CheckCircle /> {item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {currentPrompt.resultData.type === 'adversarial' && (
                <div className="result-grid">
                  <div className="result-left">
                    <h3>Model Accuracy</h3>
                    <BarChart values={[30, 95]} colors={['#ef4444', '#10b981']} />
                    <div className="model-labels">
                      <div className="label weak">Weak Model</div>
                      <div className="label strong">Strong Model</div>
                    </div>
                  </div>
                  <div className="result-right">
                    <div className="breaking-card">
                      <div className="flex items-center gap-2 mb-2">
                        <Icons.Brain />
                        <h4>{currentPrompt.resultData.breakingCase?.title}</h4>
                      </div>
                      <ul className="detail-list">
                        {currentPrompt.resultData.breakingCase?.details.map((d, i) => (
                          <li key={i}><span className="bullet"><Icons.Lightning /></span>{d}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="model-comparison">
                      <div className="model weak">
                        <div className="model-result fail flex items-center justify-center gap-1"><Icons.XCircle /> {currentPrompt.resultData.breakingCase?.weakModel}</div>
                        <span>Vulnerable</span>
                      </div>
                      <div className="model strong">
                        <div className="model-result pass flex items-center justify-center gap-1"><Icons.CheckCircle /> {currentPrompt.resultData.breakingCase?.strongModel}</div>
                        <span>Protected</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentPrompt.resultData.type === 'worstCase' && (
                <div className="result-grid">
                  <div className="result-left">
                    <h3>Crisis Timeline</h3>
                    <LineChart dataPoints={[100, 85, 65, 45, 30, 20, 10]} />
                    <div className="metric-label">Day 1 → Day 90 Projection</div>
                  </div>
                  <div className="result-right">
                    <div className="metrics-grid">
                      {currentPrompt.resultData.scenario?.metrics?.map((metric, i) => (
                        <div key={i} className={`metric-box ${metric.trend}`}>
                          <div className="metric-label">{metric.label}</div>
                          <div className={`metric-value ${metric.trend}`}>{metric.value}</div>
                          <div className="trend-icon">{metric.trend === 'up' ? <Icons.TrendingUp /> : <Icons.TrendingDown />}</div>
                        </div>
                      ))}
                    </div>
                    <div className="safety-badge">
                      <div className="badge-icon flex justify-center"><Icons.Shield /></div>
                      <h4>{currentPrompt.resultData.badge?.title}</h4>
                      <p>{currentPrompt.resultData.badge?.subtitle}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SyntheticDataAnimation;
