import { ProjectItem } from '../data/portfolioData';

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.screenshotUrl) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-t-xl border-b border-slate-800 bg-[#0D1527]">
        <img
          src={project.screenshotUrl}
          alt={`${project.title} screenshot`}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-t-xl border-b border-slate-800 bg-[#0D1527] p-5">
      {project.visualTheme === 'freight' && (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="freightLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#E2B866" />
            </linearGradient>
          </defs>
          <g stroke="#1E293B" strokeWidth="1">
            <line x1="30" y1="35" x2="370" y2="35" />
            <line x1="30" y1="80" x2="370" y2="80" />
            <line x1="30" y1="125" x2="370" y2="125" />
            <line x1="30" y1="165" x2="370" y2="165" />
          </g>
          <path
            d="M35 145 C85 135, 110 95, 165 102 C220 110, 260 65, 315 58 L365 44"
            fill="none"
            stroke="url(#freightLine)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M35 152 C95 148, 130 128, 185 122 C245 115, 290 92, 365 76"
            fill="none"
            stroke="#475569"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="165" cy="102" r="4" fill="#60A5FA" />
          <circle cx="315" cy="58" r="4" fill="#E2B866" />
          <circle cx="365" cy="44" r="5" fill="#E2B866" />
          <text x="32" y="24" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            EAST COAST BULK FREIGHT FORECAST · INDICATOR MODEL
          </text>
        </svg>
      )}

      {project.visualTheme === 'voice' && (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          aria-hidden="true"
        >
          <text x="32" y="24" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            VOICE-FIRST JURY MENTOR · INTERACTIVE SESSION
          </text>
          <g transform="translate(55, 105)">
            {[18, 36, 54, 28, 66, 44, 72, 32, 58, 40, 24, 52, 64, 30, 46, 20].map(
              (h, idx) => (
                <rect
                  key={idx}
                  x={idx * 18}
                  y={-h / 2}
                  width="6"
                  height={h}
                  rx="3"
                  fill={idx % 3 === 0 ? '#E2B866' : '#60A5FA'}
                  opacity={idx % 2 === 0 ? 0.9 : 0.55}
                />
              ),
            )}
          </g>
          <rect
            x="32"
            y="150"
            width="336"
            height="24"
            rx="6"
            fill="#131C31"
            stroke="#1E293B"
          />
          <text x="44" y="166" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            Q: How does your architecture handle edge-case inputs?
          </text>
        </svg>
      )}

      {project.visualTheme === 'energy' && (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          aria-hidden="true"
        >
          <text x="32" y="24" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            52,000+ RECORDS · CONSUMPTION PATTERN ANALYSIS
          </text>
          {[42, 64, 52, 88, 104, 78, 96, 118, 84, 70, 92, 110].map((barH, idx) => (
            <rect
              key={idx}
              x={36 + idx * 28}
              y={168 - barH}
              width="16"
              height={barH}
              rx="3"
              fill={idx === 7 ? '#E2B866' : '#334155'}
            />
          ))}
          <polyline
            points="44,122 72,102 100,114 128,78 156,64 184,88 212,72 240,50 268,84 296,98 324,76 352,58"
            fill="none"
            stroke="#60A5FA"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {project.visualTheme === 'huffman' && (
        <svg
          viewBox="0 0 400 200"
          className="h-full w-full"
          aria-hidden="true"
        >
          <text x="32" y="24" fill="#94A3B8" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            HUFFMAN CODING TREE · LOSSLESS COMPRESSION
          </text>
          <g stroke="#475569" strokeWidth="1.5">
            <line x1="200" y1="52" x2="125" y2="98" />
            <line x1="200" y1="52" x2="275" y2="98" />
            <line x1="125" y1="98" x2="82" y2="148" />
            <line x1="125" y1="98" x2="168" y2="148" />
            <line x1="275" y1="98" x2="232" y2="148" />
            <line x1="275" y1="98" x2="318" y2="148" />
          </g>
          <circle cx="200" cy="52" r="14" fill="#16213A" stroke="#E2B866" strokeWidth="1.5" />
          <circle cx="125" cy="98" r="12" fill="#16213A" stroke="#60A5FA" strokeWidth="1.5" />
          <circle cx="275" cy="98" r="12" fill="#16213A" stroke="#60A5FA" strokeWidth="1.5" />
          {[82, 168, 232, 318].map((x, idx) => (
            <rect
              key={x}
              x={x - 16}
              y="138"
              width="32"
              height="24"
              rx="5"
              fill="#131C31"
              stroke="#334155"
            />
          ))}
          <text x="193" y="56" fill="#E2B866" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            1.0
          </text>
          <text x="72" y="154" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            00
          </text>
          <text x="158" y="154" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            01
          </text>
          <text x="222" y="154" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            10
          </text>
          <text x="308" y="154" fill="#CBD5E1" fontSize="10" fontFamily="IBM Plex Mono, monospace">
            11
          </text>
        </svg>
      )}
    </div>
  );
}
