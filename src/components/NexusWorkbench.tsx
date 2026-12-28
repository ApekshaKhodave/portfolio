import { useState, type KeyboardEvent } from 'react';
import {
  Check,
  Cpu,
  FileCode2,
  Info,
  ListChecks,
  LockKeyhole,
  MessageSquare,
  Plus,
  Route,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LogoMark } from './Icons';

type Stage = 'route' | 'plan' | 'approve' | 'edit';

const STAGES: { id: Stage; step: string; label: string }[] = [
  { id: 'route', step: '01', label: 'Route' },
  { id: 'plan', step: '02', label: 'Plan' },
  { id: 'approve', step: '03', label: 'Approve' },
  { id: 'edit', step: '04', label: 'Edit' },
];

const PLAN_STEPS = [
  { title: 'Inspect the existing auth API', owner: 'Code agent' },
  { title: 'Design a rate-limiting strategy', owner: 'Supervisor' },
  { title: 'Draft changes across 3 coordinated files', owner: 'Code agent' },
  { title: 'Review security & edge cases', owner: 'Review agent' },
];

const FILES = ['api/auth.js', 'middleware/rateLimit.js', 'config/security.js'];

function StageSwitch({ stage, onNavigate }: { stage: Stage; onNavigate: (stage: Stage) => void }) {
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
    );
    const currentIndex = tabs.findIndex((tab) => tab === document.activeElement);
    if (currentIndex < 0) return;
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    tabs[nextIndex].focus();
    onNavigate(STAGES[nextIndex].id);
  };

  return (
    <div className="wb__steps" role="tablist" aria-label="NEXUS workflow stages" onKeyDown={onKeyDown}>
      {STAGES.map((item) => {
        const selected = stage === item.id;
        return (
          <button
            key={item.id}
            id={`wb-tab-${item.id}`}
            type="button"
            role="tab"
            aria-selected={selected}
            aria-controls={`wb-panel-${item.id}`}
            tabIndex={selected ? 0 : -1}
            className={`wb__step${selected ? ' is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span>{item.step}</span>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

function RouteStage() {
  return (
    <div className="wb-route">
      <div className="wb-stage-head">
        <span className="wb-kicker">
          <Sparkles size={12} aria-hidden="true" />
          Supervisor
        </span>
        <p>Reads intent, splits the work and routes each piece.</p>
      </div>

      <div className="wb-route__map">
        <div className="wb-node wb-node--supervisor">
          <span className="wb-node__icon">
            <Sparkles size={14} aria-hidden="true" />
          </span>
          <span className="wb-node__copy">
            <small>AI supervisor</small>
            <strong>Plans &amp; delegates</strong>
          </span>
        </div>

        <div className="wb-route__connector" aria-hidden="true">
          <span />
        </div>

        <div className="wb-route__agents">
          <div className="wb-node wb-node--assigned">
            <span className="wb-node__dot" aria-hidden="true" />
            <span className="wb-node__copy">
              <small>Specialist agent</small>
              <strong>Code agent</strong>
            </span>
            <span className="wb-node__tag">Assigned</span>
          </div>
          <div className="wb-node">
            <span className="wb-node__dot wb-node__dot--muted" aria-hidden="true" />
            <span className="wb-node__copy">
              <small>Specialist agent</small>
              <strong>Review agent</strong>
            </span>
            <span className="wb-node__tag wb-node__tag--muted">Next</span>
          </div>
        </div>
      </div>

      <div className="wb-route__foot">
        <span>
          <Route size={12} aria-hidden="true" /> Intent: API hardening
        </span>
        <span>
          <Cpu size={12} aria-hidden="true" /> Strategy: Specialist routing
        </span>
      </div>
    </div>
  );
}

function PlanStage() {
  return (
    <div className="wb-plan">
      <div className="wb-stage-head">
        <span className="wb-kicker">
          <ListChecks size={12} aria-hidden="true" />
          Supervisor plan
        </span>
        <span className="wb-mini-pill">4 steps</span>
      </div>
      <ol className="wb-plan__list">
        {PLAN_STEPS.map((item, index) => (
          <li key={item.title}>
            <span className="wb-plan__num">{String(index + 1).padStart(2, '0')}</span>
            <span className="wb-plan__copy">
              <strong>{item.title}</strong>
              <small>Owner · {item.owner}</small>
            </span>
            <Check size={13} strokeWidth={2} aria-hidden="true" />
          </li>
        ))}
      </ol>
      <p className="wb-inline-note">
        <Info size={12} aria-hidden="true" />
        Every step is routed to a specialist before code is generated.
      </p>
    </div>
  );
}

function ApproveStage({ onApprove, onPlan }: { onApprove: () => void; onPlan: () => void }) {
  return (
    <div className="wb-approve">
      <div className="wb-approve__notice">
        <span className="wb-approve__icon">
          <ShieldCheck size={18} aria-hidden="true" />
        </span>
        <div>
          <strong>Approval required before execution</strong>
          <p>NEXUS has staged changes across 3 files. Nothing is written until you approve.</p>
        </div>
      </div>

      <ul className="wb-files">
        {FILES.map((file, index) => (
          <li key={file}>
            <FileCode2 size={13} aria-hidden="true" />
            <span>{file}</span>
            <em>{index === 1 ? 'New' : 'Staged'}</em>
          </li>
        ))}
      </ul>

      <div className="wb-approve__actions">
        <button type="button" className="wb-btn wb-btn--primary" onClick={onApprove}>
          <Check size={13} strokeWidth={2.2} aria-hidden="true" />
          Approve &amp; apply
        </button>
        <button type="button" className="wb-btn" onClick={onPlan}>
          Request changes
        </button>
        <span className="wb-approve__hint">Illustrative controls</span>
      </div>
    </div>
  );
}

function EditStage({ approved, onApproveStage }: { approved: boolean; onApproveStage: () => void }) {
  return (
    <div className="wb-edit">
      <div className="wb-stage-head wb-stage-head--split">
        <span className="wb-kicker">
          <FileCode2 size={12} aria-hidden="true" />
          Coordinated multi-file edit
        </span>
        <span className={`wb-status${approved ? ' is-applied' : ''}`}>
          {approved ? (
            <>
              <Check size={11} strokeWidth={2.4} aria-hidden="true" /> Applied after approval
            </>
          ) : (
            <>
              <LockKeyhole size={11} aria-hidden="true" /> Preview only
            </>
          )}
        </span>
      </div>

      <div className="wb-diff">
        <div className="wb-diff__bar">
          <span>
            <FileCode2 size={12} aria-hidden="true" /> middleware/rateLimit.js
          </span>
          <em>modified</em>
        </div>
        <div className="wb-diff__code">
          <span className="dl dl--ctx">
            <i> </i>
            <code>import &#123; rateLimiter &#125; from &apos;../lib/limiter.js&apos;;</code>
          </span>
          <span className="dl dl--add">
            <i>+</i>
            <code>export const authLimiter = rateLimiter(&#123;</code>
          </span>
          <span className="dl dl--add">
            <i>+</i>
            <code>&nbsp;&nbsp;windowMs: 60_000,</code>
          </span>
          <span className="dl dl--add">
            <i>+</i>
            <code>&nbsp;&nbsp;max: 30,</code>
          </span>
          <span className="dl dl--add">
            <i>+</i>
            <code>&#125;);</code>
          </span>
        </div>
      </div>

      <div className="wb-edit__files">
        {FILES.map((file, index) => (
          <span key={file}>
            <FileCode2 size={12} aria-hidden="true" />
            {file}
            <em>{index === 1 ? 'new' : 'updated'}</em>
          </span>
        ))}
      </div>

      {!approved && (
        <button type="button" className="wb-btn wb-btn--ghost" onClick={onApproveStage}>
          <ShieldCheck size={13} aria-hidden="true" />
          Review &amp; approve
        </button>
      )}
    </div>
  );
}

/**
 * Interactive, illustrative walkthrough of the NEXUS AI workflow.
 * It is a concept preview built for the portfolio, not a screenshot of the app.
 */
export function NexusWorkbench() {
  const [stage, setStage] = useState<Stage>('route');
  const [approved, setApproved] = useState(false);

  return (
    <div className="wb">
      <div className="wb__chrome">
        <div className="wb__chrome-left">
          <div className="win-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="wb__app">
            <LogoMark size={18} />
            NEXUS
          </span>
          <span className="wb__crumb">/ workspace</span>
        </div>
        <div className="wb__chrome-right">
          <span className="wb__chip wb__chip--qwen">Qwen</span>
          <span className="wb__chip wb__chip--green">
            <i aria-hidden="true" />
            Offline
          </span>
        </div>
      </div>

      <div className="wb__body">
        <aside className="wb__side" aria-hidden="true">
          <div className="wb__side-head">
            <span>Sessions</span>
            <Plus size={13} />
          </div>
          <div className="wb__side-item is-active">
            <MessageSquare size={12} />
            Rate limit auth
          </div>
          <div className="wb__side-item">
            <MessageSquare size={12} />
            Refactor auth flow
          </div>
          <div className="wb__side-item">
            <MessageSquare size={12} />
            Add API tests
          </div>
          <span className="wb__side-spacer" />
          <div className="wb__side-meta">
            <span>Model</span>
            <strong>Qwen · local</strong>
          </div>
          <div className="wb__side-meta">
            <span>Network</span>
            <strong className="is-green">Offline</strong>
          </div>
        </aside>

        <div className="wb__main">
          <div className="wb__task">
            <span className="wb__task-label">Task</span>
            <p>Add rate limiting to the auth API.</p>
            <span className="wb__preview-tag">Illustrative preview</span>
          </div>

          <StageSwitch stage={stage} onNavigate={setStage} />

          <div
            className="wb__stage"
            id={`wb-panel-${stage}`}
            role="tabpanel"
            aria-labelledby={`wb-tab-${stage}`}
            key={stage}
          >
            {stage === 'route' && <RouteStage />}
            {stage === 'plan' && <PlanStage />}
            {stage === 'approve' && (
              <ApproveStage
                onApprove={() => {
                  setApproved(true);
                  setStage('edit');
                }}
                onPlan={() => setStage('plan')}
              />
            )}
            {stage === 'edit' && (
              <EditStage approved={approved} onApproveStage={() => setStage('approve')} />
            )}
          </div>
        </div>
      </div>

      <div className="wb__status">
        <span className="wb__status-left">
          <span className="pulse-dot pulse-dot--small" aria-hidden="true" />
          Local session
        </span>
        <span className="wb__status-right">
          <LockKeyhole size={11} aria-hidden="true" />
          Human approval before execution
        </span>
      </div>
    </div>
  );
}
