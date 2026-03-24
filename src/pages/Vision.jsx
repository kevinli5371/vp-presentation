import { useState } from 'react'
import styles from './Vision.module.css'

const RED = '#E53935'
const RED_DARK = '#C62828'
const RED_MID = '#D32F2F'

const nodes = [
  {
    id: 'center',
    label: 'Kevin for VP Prod',
    x: 50, y: 44,
    tier: 0,
    color: RED,
    desc: 'Two core pillars drive my vision as VP Prod 1. Building a tighter community within the team, and 2. making sure communication actually stays consistent throughout the year.',
  },
  {
    id: 'community',
    label: 'Community',
    x: 27, y: 30,
    tier: 1,
    parent: 'center',
    color: RED,
    desc: 'I want to be genuinely present with every director and exec, not just someone who manages from afar. Being a real part of Prod matters to me.',
  },
  {
    id: 'communication',
    label: 'Communication',
    x: 73, y: 30,
    tier: 1,
    parent: 'center',
    color: RED_DARK,
    desc: 'Everyone on the team should always know what is going on and be on the same page. That starts with me being consistent and staying on top of things.',
  },
  // Community children
  {
    id: 'director-bonds',
    label: 'Director Relationships',
    x: 10, y: 12,
    tier: 2,
    parent: 'community',
    color: RED,
    desc: 'Regular 1-on-1s with directors to understand their goals and make sure they feel supported throughout the year.',
  },
  {
    id: 'exec-involvement',
    label: 'Exec Involvement',
    x: 9, y: 46,
    tier: 2,
    parent: 'community',
    color: RED,
    desc: 'Showing up to all shoots and events and being an active voice for the prod team, giving feedback and ideas for the team to improve.',
  },
  {
    id: 'team-culture',
    label: 'Team Culture',
    x: 30, y: 8,
    tier: 2,
    parent: 'community',
    color: RED,
    desc: 'Building a team that actually feels like a family/friends. Hanging out, studying together, and having a space where everyone feels like they belong.',
  },
  {
    id: 'active-presence',
    label: 'Active Presence',
    x: 28, y: 58,
    tier: 2,
    parent: 'community',
    color: RED,
    desc: 'Working together with the team during shoots and events and staying connected in the Prod group chat even though im on CAB.',
  },
  // Communication children
  {
    id: 'check-ins',
    label: 'Weekly Check-ins',
    x: 70, y: 8,
    tier: 2,
    parent: 'communication',
    color: RED_DARK,
    desc: 'Consistent weekly check-ins with directors to track where things are at, catch problems early, and keep energy up through the semester.',
  },
  {
    id: 'feedback',
    label: 'Open Feedback',
    x: 91, y: 46,
    tier: 2,
    parent: 'communication',
    color: RED_DARK,
    desc: 'Creating a space where directors feel comfortable raising concerns. I want feedback to flow both ways, not just top down.',
  },
  {
    id: 'updates',
    label: 'Consistent Updates',
    x: 72, y: 58,
    tier: 2,
    parent: 'communication',
    color: RED_DARK,
    desc: 'Keeping the whole team in the loop with regular updates so no one is caught off guard by decisions or changes in direction.',
  },
  {
    id: 'team-syncs',
    label: 'Team Bonding',
    x: 91, y: 12,
    tier: 2,
    parent: 'communication',
    color: RED_DARK,
    desc: 'Monthly workshops/hangouts for the whole team to bond and align on what we are working toward.',
  },
  // Resources
  {
    id: 'resources',
    label: 'Resources',
    x: 50, y: 62,
    tier: 1,
    parent: 'center',
    color: RED_MID,
    desc: 'Directors should never feel unprepared. I want to make sure the team always has what they need, whether that is gear, references, or material from people who have done this before.',
  },
  {
    id: 'gear',
    label: 'Camera & Tripod',
    x: 18, y: 77,
    tier: 2,
    parent: 'resources',
    color: RED_MID,
    desc: 'I will provide my personal camera and tripod for shoots so directors always have solid gear available and never have to worry about not having equipment.',
  },
  {
    id: 'prev-resources',
    label: 'Past Director Materials',
    x: 50, y: 77,
    tier: 2,
    parent: 'resources',
    color: RED_MID,
    desc: 'I will share templates, guides, and notes from previous directors so new directors can learn from what has already been done and hit the ground running.',
  },
  {
    id: 'prep',
    label: 'Always Prepared',
    x: 82, y: 77,
    tier: 2,
    parent: 'resources',
    color: RED_MID,
    desc: 'Between shared gear and a library of past resources, my goal is that no director ever walks into a shoot or project feeling underprepared.',
  },
]

const edges = [
  { from: 'center', to: 'community' },
  { from: 'center', to: 'communication' },
  { from: 'community', to: 'director-bonds' },
  { from: 'community', to: 'exec-involvement' },
  { from: 'community', to: 'team-culture' },
  { from: 'community', to: 'active-presence' },
  { from: 'communication', to: 'check-ins' },
  { from: 'communication', to: 'feedback' },
  { from: 'communication', to: 'updates' },
  { from: 'communication', to: 'team-syncs' },
  { from: 'center', to: 'resources' },
  { from: 'resources', to: 'gear' },
  { from: 'resources', to: 'prev-resources' },
  { from: 'resources', to: 'prep' },
]

function getNode(id) { return nodes.find(n => n.id === id) }

function isConnected(nodeId, hoveredId) {
  if (!hoveredId || nodeId === hoveredId) return !!hoveredId && nodeId === hoveredId
  return edges.some(e => (e.from === hoveredId && e.to === nodeId) || (e.to === hoveredId && e.from === nodeId))
}

function tooltipSide(node) {
  if (node.y > 74) return 'top'
  if (node.x < 40) return 'right'
  if (node.x > 60) return 'left'
  return 'bottom'
}

export default function Vision() {
  const [hovered, setHovered] = useState(null)
  const hoveredNode = hovered ? getNode(hovered) : null

  return (
    <div className={styles.page}>
      <div className={styles.titleBlock}>
        <h1 className={styles.heading}>Vision</h1>
        <p className={styles.sub}>Hover any node to explore</p>
      </div>

      <div className={`${styles.infoBar} ${hoveredNode ? styles.infoBarVisible : ''}`}>
        {hoveredNode && (
          <>
            <span className={styles.infoLabel} style={{ color: hoveredNode.color }}>{hoveredNode.label}</span>
            <span className={styles.infoDesc}>{hoveredNode.desc}</span>
          </>
        )}
      </div>

      <div className={styles.canvas}>
        <svg className={styles.svg} xmlns="http://www.w3.org/2000/svg">
          {edges.map(edge => {
            const a = getNode(edge.from)
            const b = getNode(edge.to)
            const active = hovered && (edge.from === hovered || edge.to === hovered)
            const faded = hovered && !active
            return (
              <line
                key={`${edge.from}-${edge.to}`}
                x1={`${a.x}%`} y1={`${a.y}%`}
                x2={`${b.x}%`} y2={`${b.y}%`}
                stroke={active ? b.color : '#e0e0e0'}
                strokeWidth={active ? 2 : 1}
                opacity={faded ? 0.15 : 1}
                style={{ transition: 'all 0.25s' }}
              />
            )
          })}
        </svg>

        {nodes.map(node => {
          const isHov = hovered === node.id
          const connected = isConnected(node.id, hovered)
          const dimmed = hovered && !isHov && !connected
          const side = tooltipSide(node)

          return (
            <div
              key={node.id}
              className={[
                styles.nodeWrap,
                isHov ? styles.nodeHov : '',
                dimmed ? styles.nodeDim : '',
              ].join(' ')}
              style={{ left: `${node.x}%`, top: `${node.y}%`, '--c': node.color }}
              onMouseEnter={() => setHovered(node.id)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className={styles.glow} />
              <div className={`${styles.circle} ${styles[`tier${node.tier}`]}`}>
                <span className={styles.nodeLabel}>{node.label}</span>
              </div>
              {isHov && (
                <div className={`${styles.tooltip} ${styles[`tip-${side}`]}`}>
                  <strong>{node.label}</strong>
                  <p>{node.desc}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
