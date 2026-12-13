import { useId, useState } from 'react'
import { useLanguage } from '../../context/languageContext.js'

const diagramKindForLesson = (lessonId) => {
  if ([3, 6, 14].includes(Number(lessonId))) return 'led'
  if ([5, 7, 8].includes(Number(lessonId))) return 'sensor'
  if ([15, 20].includes(Number(lessonId))) return 'plant'
  return 'flow'
}

function DiagramNode({ node, x, y, width, height, direction }) {
  return (
    <g>
      <rect
        fill="#f3f7ff"
        height={height}
        rx="14"
        stroke="#8aabd8"
        strokeWidth="2"
        width={width}
        x={x}
        y={y}
      />
      <text
        direction={direction}
        fill="#17345f"
        fontSize="14"
        fontWeight="700"
        textAnchor="middle"
        x={x + width / 2}
        y={y + height / 2 - 5}
      >
        {node.title}
      </text>
      {node.detail && (
        <text
          direction={direction}
          fill="#52647d"
          fontSize="11"
          textAnchor="middle"
          x={x + width / 2}
          y={y + height / 2 + 17}
        >
          {node.detail}
        </text>
      )}
    </g>
  )
}

function SvgDiagram({ kind, diagram, labels, direction, id }) {
  const marker = `${id}-arrow`

  return (
    <svg
      aria-labelledby={`${id}-title ${id}-description`}
      className="svg-diagram"
      direction={direction}
      role="img"
      viewBox={kind === 'sensor' ? '0 0 800 230' : kind === 'plant' ? '0 0 820 270' : '0 0 820 190'}
    >
      <title id={`${id}-title`}>{diagram.title}</title>
      <desc id={`${id}-description`}>{labels.visualDescription}</desc>
      <defs>
        <marker
          id={marker}
          markerHeight="8"
          markerWidth="8"
          orient="auto-start-reverse"
          refX="7"
          refY="4"
        >
          <path d="M0,0 L8,4 L0,8 Z" fill="#3972bd" />
        </marker>
      </defs>
      {kind === 'sensor' ? (
        <>
          <rect fill="#f3f7ff" height="135" rx="14" stroke="#8aabd8" strokeWidth="2" width="190" x="30" y="45" />
          <text direction={direction} fill="#17345f" fontSize="16" fontWeight="700" textAnchor="middle" x="125" y="77">{diagram.sensor}</text>
          <rect fill="#edf8f5" height="160" rx="14" stroke="#71b4a4" strokeWidth="2" width="170" x="600" y="32" />
          <text direction={direction} fill="#14564d" fontSize="17" fontWeight="700" textAnchor="middle" x="685" y="66">{diagram.board}</text>
          {[
            { label: diagram.vcc, y1: 90, y2: 90 },
            { label: diagram.gnd, y1: 120, y2: 125 },
            { label: diagram.data, y1: 150, y2: 160 },
          ].map(({ label, y1, y2 }) => (
            <g key={label}>
              <line
                markerEnd={`url(#${marker})`}
                stroke="#3972bd"
                strokeWidth="3"
                x1="220"
                x2="592"
                y1={y1}
                y2={y2}
              />
              <rect fill="#fff" height="20" rx="5" width="120" x="346" y={y1 - 17} />
              <text direction={direction} fill="#243b5a" fontSize="12" fontWeight="700" textAnchor="middle" x="406" y={y1 - 3}>{label}</text>
            </g>
          ))}
          <text direction={direction} fill="#52647d" fontSize="12" textAnchor="middle" x="400" y="214">{diagram.note}</text>
        </>
      ) : kind === 'plant' ? (
        <>
          {diagram.nodes.slice(0, 4).map((node, index) => {
            const x = 15 + index * 200
            return (
              <g key={node.title}>
                <DiagramNode direction={direction} height={78} node={node} width={175} x={x} y={38} />
                {index < 3 && (
                  <line
                    markerEnd={`url(#${marker})`}
                    stroke="#3972bd"
                    strokeWidth="3"
                    x1={x + 176}
                    x2={x + 194}
                    y1="77"
                    y2="77"
                  />
                )}
              </g>
            )
          })}
          <line markerEnd={`url(#${marker})`} stroke="#3972bd" strokeWidth="3" x1="295" x2="405" y1="120" y2="166" />
          <DiagramNode direction={direction} height={72} node={diagram.nodes[4]} width={230} x="300" y="166" />
        </>
      ) : (
        diagram.nodes.map((node, index) => {
          const x = 20 + index * 200
          return (
            <g key={node.title}>
              <DiagramNode direction={direction} height={82} node={node} width={170} x={x} y={52} />
              {index < diagram.nodes.length - 1 && (
                <line
                  markerEnd={`url(#${marker})`}
                  stroke="#3972bd"
                  strokeWidth="3"
                  x1={x + 171}
                  x2={x + 194}
                  y1="93"
                  y2="93"
                />
              )}
            </g>
          )
        })
      )}
    </svg>
  )
}

export default function CircuitDiagram({
  lessonId,
  caption,
  notes,
  hardwareSteps = [],
  wokwiSteps = [],
  expectedResult,
  initialMode = 'visual',
  showTabs = true,
  compact = false,
}) {
  const { isRTL, ui } = useLanguage()
  const id = useId().replaceAll(':', '')
  const labels = ui.projectsPage
  const modes = labels.diagramModes
  const [mode, setMode] = useState(initialMode)
  const kind = diagramKindForLesson(lessonId)
  const diagram = labels.diagrams[kind]
  const direction = isRTL ? 'rtl' : 'ltr'

  const safetyNote = modes.safetyNote
  const hardwareContent = [
    ...hardwareSteps,
    modes.safetyNote,
  ]

  return (
    <div className={`diagram-box${compact ? ' compact' : ''}`} dir={direction}>
      {showTabs && (
        <div className="diagram-tabs" role="tablist" aria-label={modes.diagramTitle}>
          {[
            ['visual', modes.visual],
            ['hardware', modes.hardware],
            ['simulator', modes.simulator],
          ].map(([value, label]) => (
            <button
              aria-controls={`${id}-panel`}
              aria-selected={mode === value}
              className={mode === value ? 'diagram-tab active' : 'diagram-tab'}
              id={`${id}-${value}`}
              key={value}
              onClick={() => setMode(value)}
              role="tab"
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div
        aria-labelledby={showTabs ? `${id}-${mode}` : undefined}
        className="diagram-panel"
        id={`${id}-panel`}
        role={showTabs ? 'tabpanel' : undefined}
      >
        {mode === 'visual' ? (
          <>
            <h3>{diagram.title}</h3>
            <p>{caption || modes.visualDescription}</p>
            <SvgDiagram diagram={diagram} direction={direction} id={id} kind={kind} labels={labels} />
            {notes && <p className="diagram-note">{notes}</p>}
          </>
        ) : mode === 'hardware' ? (
          <>
            <h3>{modes.hardware}</h3>
            <p className="diagram-safety">{safetyNote}</p>
            <ol>
              {hardwareContent.map((step, index) => <li key={`${index}-${step}`}>{step}</li>)}
            </ol>
          </>
        ) : (
          <>
            <h3>{modes.simulator}</h3>
            <ol>
              {wokwiSteps.map((step, index) => <li key={`${index}-${step}`}>{step}</li>)}
            </ol>
            <a href="https://wokwi.com" rel="noreferrer" target="_blank">
              {labels.simulatorLink}
            </a>
          </>
        )}
        {expectedResult && <p className="diagram-result"><strong>{labels.expectedResult}</strong> {expectedResult}</p>}
      </div>
    </div>
  )
}
