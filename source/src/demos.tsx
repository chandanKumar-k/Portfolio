import { useEffect, useRef, useState } from 'react'
import {
  Github,
  X,
  CircleCheck,
  TriangleAlert,
  Ticket,
  Users,
  AppWindow,
  Play,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react'
export const home = 'https://github.com/chandanKumar-k'
export const projects = [
  {
    id: 'ghost',
    title: 'GhostMerge',
    repo: 'GhostMerge',
    tags: ['Python', 'Git', 'Machine learning'],
    description:
      'Finds bugs that only appear when two passing Git branches merge.',
    detail:
      'The test runner compares a shared ancestor, both branches and a trial merge. In a 64-case checkout example, the random forest put all five failures in the first five tests. The original order caught one.',
  },
  {
    id: 'ride',
    title: 'Bengaluru Ride Dispatch',
    repo: 'Bengaluru-Ride-Dispatch',
    tags: ['C++17', 'WebAssembly', 'JavaScript'],
    description:
      'Matches drivers to riders across 32 Bengaluru landmarks. Try a batch of rides or ask Milo how rain changes the fare.',
    detail:
      'Choose Batch mode, then Load sample to compare pickup times. Matching the three rides together cuts their total wait from 61 to 32 minutes.',
  },
  {
    id: 'seat',
    title: 'LastSeat',
    repo: 'LastSeat',
    tags: ['FastAPI', 'PostgreSQL', 'WebSockets'],
    description:
      'Handles simultaneous seat reservations and moves people off the waitlist as seats open.',
    detail:
      'A database transaction locks the event while a reservation is checked. Try sending 50 requests for the last seat, then cancel the winning ticket.',
  },
  {
    id: 'drive',
    title: 'DriveDesk',
    repo: 'DriveDesk',
    tags: ['React', 'TypeScript', 'FastAPI'],
    description:
      'Helps students check eligibility and placement officers track applications through interviews.',
    detail:
      'The server checks verified academic records against each opening. Changing a grade sends the profile back for officer review. Each student can see the reason a drive is unavailable.',
  },
]
function Merge() {
  const [offer, setOffer] = useState(true),
    [member, setMember] = useState(true)
  const amount = 100 - (member ? 60 : 0) - (offer ? 50 : 0)
  return (
    <>
      <h3>Can two discounts break checkout?</h3>
      <p className="fine">Illustrative checkout · ₹100 order</p>
      <div className="switches">
        <label>
          <input
            type="checkbox"
            checked={member}
            onChange={(e) => setMember(e.target.checked)}
          />
          Member discount (₹60)
        </label>
        <label>
          <input
            type="checkbox"
            checked={offer}
            onChange={(e) => setOffer(e.target.checked)}
          />
          Coupon (₹50)
        </label>
      </div>
      <div className="metrics" aria-live="polite">
        {['Original', 'Branch A', 'Branch B', 'Merged'].map((label, i) => (
          <div key={label}>
            <small>{label}</small>
            <b className={i === 3 && amount < 0 ? 'bad' : ''}>
              {i === 3 && amount < 0 ? '−' : ''}₹
              {[100, member ? 40 : 100, offer ? 50 : 100, Math.abs(amount)][i]}
            </b>
          </div>
        ))}
      </div>
      <div className={'verdict ' + (amount < 0 ? 'bad' : 'good')} role="status">
        {amount < 0 ? <TriangleAlert /> : <CircleCheck />}
        {amount < 0
          ? 'Both branches pass separately. Together the discounts exceed the order value.'
          : 'The total stays at or above zero. This checkout passes.'}
      </div>
      <a
        className="minorLink"
        href={home + '/GhostMerge/blob/main/research/scenarios.json'}
        target="_blank"
        rel="noreferrer"
      >
        See the recorded test results
      </a>
    </>
  )
}
const simulator = './dispatch.html'

function Ride() {
  return (
    <iframe
      className="rideFrame"
      title="Bengaluru Ride Dispatch simulator"
      src={simulator}
    />
  )
}

function Seat() {
  const [n, setN] = useState(50),
    [holder, setHolder] = useState(0)
  return (
    <>
      <h3>One seat, multiple requests</h3>
      <p className="fine">
        In this browser simulation, requests arrive in ticket order. The full
        app uses PostgreSQL locks.
      </p>
      <label className="range">
        Requests <strong>{n}</strong>
        <input
          type="range"
          min="2"
          max="50"
          value={n}
          onChange={(e) => {
            setN(+e.target.value)
            setHolder(0)
          }}
        />
      </label>
      <div className="metrics" aria-live="polite">
        <div>
          <small>
            <Ticket size={16} /> Seat holder
          </small>
          <b>{holder ? '#' + holder : 'Open'}</b>
        </div>
        <div>
          <small>
            <Users size={16} /> Waiting
          </small>
          <b>{holder ? n - holder : 0}</b>
        </div>
      </div>
      <div className="flex gap-3 flex-wrap">
        <button
          className="primary"
          disabled={holder === n}
          onClick={() => setHolder(holder + 1)}
        >
          {holder ? <Ticket /> : <Play />}
          {holder === 0
            ? 'Run simulation'
            : holder === n
              ? 'Queue empty'
              : 'Cancel and promote'}
        </button>
        <button
          className="secondary"
          onClick={() => {
            setN(50)
            setHolder(0)
          }}
        >
          <RotateCcw />
          Reset
        </button>
      </div>
      <p role="status" className="fine mt-4">
        {holder > 1
          ? 'Ticket #' +
            (holder - 1) +
            ' cancelled. Ticket #' +
            holder +
            ' took the released seat.'
          : holder
            ? 'One reservation succeeded. Cancel it to let the next person in.'
            : 'Choose how many people try to reserve the final seat.'}
      </p>
    </>
  )
}
function Drive() {
  const [cg, setCg] = useState(7.8),
    [review, approve] = useState(true)
  return (
    <>
      <h3>Does a CGPA edit unlock a drive?</h3>
      <p className="fine">
        Example opening · minimum CGPA 8.0. All other criteria are met.
      </p>
      <label className="range">
        Student CGPA <strong>{cg.toFixed(1)}</strong>
        <input
          type="range"
          min="5"
          max="10"
          step=".1"
          value={cg}
          onChange={(e) => {
            setCg(+e.target.value)
            approve(false)
          }}
        />
      </label>
      <div
        role="status"
        className={'verdict ' + (review && cg >= 8 ? 'good' : '')}
      >
        <ShieldCheck />
        {!review
          ? 'Pending officer review. The updated grade needs verification.'
          : cg >= 8
            ? 'Verified and eligible. This student can apply.'
            : 'Verified, but ' +
              (8 - cg).toFixed(1) +
              ' below the required CGPA.'}
      </div>
      <button
        className="primary"
        disabled={review}
        onClick={() => approve(true)}
      >
        <CircleCheck />
        {review ? 'Grade verified' : 'Verify as officer'}
      </button>
      <p className="fine mt-4">
        Move the slider to edit the grade, then try the officer’s role.
      </p>
    </>
  )
}
export function Demo({ index, close }: { index: number; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null),
    p = projects[index],
    Example = [Merge, Ride, Seat, Drive][index],
    ride = p.id === 'ride'
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = ''
    }
  }, [])
  return (
    <dialog
      ref={ref}
      className={ride ? 'rideDialog' : undefined}
      aria-labelledby="demo-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="dialogInner">
        <div className="flex items-center gap-4 justify-between">
          <h2 id="demo-title">{p.title}</h2>
          {ride && (
            <a
              className="plain fullRide"
              href={simulator}
              target="_blank"
              rel="noreferrer"
            >
              <AppWindow aria-hidden="true" /> Open in new tab
            </a>
          )}
          <button
            type="button"
            className="square"
            aria-label="Close demo"
            onClick={close}
          >
            <X />
          </button>
        </div>
        <p className="detail">{p.detail}</p>
        {ride ? (
          <Ride />
        ) : (
          <div className="experiment">
            <Example />
          </div>
        )}
        <div className="demoBottom">
          <span className="fine">
            {ride
              ? 'Dijkstra routing · Hungarian matching'
              : 'Interactive example'}
          </span>
          <a
            className="source"
            href={home + '/' + p.repo}
            target="_blank"
            rel="noreferrer"
          >
            <Github />
            View repository
          </a>
        </div>
      </div>
    </dialog>
  )
}
