import styles from './Experience.module.css'
import davinci from '../assets/davinci.png'
import capcut from '../assets/capcut.png'
import camera from '../assets/camera.png'
import lightroom from '../assets/lightroom.png'

const tools = [
  {
    id: 'photography',
    label: 'Photography',
    track: 'V4',
    icon: camera,
    color: '#6baed6',
    start: 0,
    width: 28,
    desc: 'Shot & directed all CSA event coverage',
    bg: '#1e2e3d',
  },
  {
    id: 'lightroom',
    label: 'Lightroom',
    track: 'V3',
    icon: lightroom,
    color: '#4a9ede',
    start: 10,
    width: 33,
    desc: 'Colour graded every photo set for socials',
    bg: '#0d2137',
  },
  {
    id: 'capcut',
    label: 'CapCut',
    track: 'V2',
    icon: capcut,
    color: '#cccccc',
    start: 22,
    width: 30,
    desc: 'Edited all reels and short-form content',
    bg: '#252525',
    iconBg: true,
  },
  {
    id: 'davinci',
    label: 'DaVinci Resolve',
    track: 'V1',
    icon: davinci,
    color: '#e8b84b',
    start: 34,
    width: 38,
    desc: 'Long-form event recaps and highlight films',
    bg: '#1e2a14',
  },
]

const TOTAL = 80
const RULER_MARKS = Array.from({ length: 5 }, (_, i) => i * 20)

function IconPlay() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M3 2l11 6-11 6z"/>
    </svg>
  )
}
function IconSkipBack() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M3 2h1.5v12H3zm2 6L13 2v12z"/>
    </svg>
  )
}
function IconSkipFwd() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
      <path d="M13 2h-1.5v12H13zm-2 6L3 2v12z"/>
    </svg>
  )
}

export default function Experience() {
  return (
    <div className={styles.nle}>

      {/* App bar */}
      <div className={styles.appBar}>
        <span className={styles.appName}>Experience</span>
        <div className={styles.timecode}>00:00:14:52</div>
        <span className={styles.appHint}>Main Timeline</span>
      </div>

      {/* Full-width monitor */}
      <div className={styles.monitor}>
        <div className={styles.monitorScreen}>
          <div className={styles.monitorScanlines} />
          <div className={styles.monitorCorner} data-pos="tl" />
          <div className={styles.monitorCorner} data-pos="tr" />
          <div className={styles.monitorCorner} data-pos="bl" />
          <div className={styles.monitorCorner} data-pos="br" />
          <h1 className={styles.monitorTitle}>Experience</h1>
        </div>
        <div className={styles.monitorBar}>
          <span className={styles.monitorTimecode}>00:00:14:52</span>
          <div className={styles.transport}>
            <button><IconSkipBack /></button>
            <button className={styles.playBtn}><IconPlay /></button>
            <button><IconSkipFwd /></button>
          </div>
          <span className={styles.monitorTimecode}>00:00:52:17</span>
        </div>
      </div>

      {/* Timeline */}
      <div className={styles.timelineArea}>

        {/* Ruler */}
        <div className={styles.ruler}>
          <div className={styles.headSpacer} />
          <div className={styles.rulerMarks}>
            {RULER_MARKS.map((m) => (
              <div key={m} className={styles.rulerMark} style={{ left: `${(m / TOTAL) * 100}%` }}>
                <span>{`00:${String(m).padStart(2, '0')}:00`}</span>
              </div>
            ))}
            <div className={styles.playhead} style={{ left: '42.5%' }}>
              <div className={styles.playheadHead} />
              <div className={styles.playheadLine} />
            </div>
          </div>
        </div>

        {/* Tracks */}
        {tools.map((tool) => (
          <div key={tool.id} className={styles.track}>
            <div className={styles.trackHead}>
              <img
                src={tool.icon}
                alt={tool.label}
                className={styles.trackIcon}
                style={tool.iconBg ? { background: '#333', borderRadius: 6, padding: 3 } : {}}
              />
              <div className={styles.trackMeta}>
                <span className={styles.trackName}>{tool.label}</span>
                <span className={styles.trackId}>{tool.track}</span>
              </div>
            </div>
            <div className={styles.lane}>
              <div
                className={styles.clip}
                style={{
                  left: `${(tool.start / TOTAL) * 100}%`,
                  width: `${(tool.width / TOTAL) * 100}%`,
                  background: tool.bg,
                  borderTop: `3px solid ${tool.color}`,
                }}
              >
                <img
                  src={tool.icon}
                  alt={tool.label}
                  className={styles.clipIcon}
                  style={tool.iconBg ? { background: '#333', borderRadius: 6, padding: 3 } : {}}
                />
                <div>
                  <span className={styles.clipName} style={{ color: tool.color }}>{tool.label}</span>
                  <span className={styles.clipDesc}>{tool.desc}</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Audio track */}
        <div className={styles.track}>
          <div className={styles.trackHead}>
            <div className={styles.trackMeta}>
              <span className={styles.trackName}>Audio</span>
              <span className={styles.trackId}>A1</span>
            </div>
          </div>
          <div className={styles.lane}>
            <div className={styles.audioClip} style={{ left: '5%', width: '72%' }}>
              <div className={styles.waveform}>
                {Array.from({ length: 120 }, (_, i) => (
                  <div
                    key={i}
                    className={styles.wavebar}
                    style={{ height: `${18 + Math.sin(i * 0.85) * 18 + Math.sin(i * 0.3) * 10}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className={styles.statusBar}>
          <span>Sequence 01</span>
          <span>23.976 fps · 1920x1080</span>
          <span>Duration: 00:00:52:17</span>
        </div>

      </div>
    </div>
  )
}
