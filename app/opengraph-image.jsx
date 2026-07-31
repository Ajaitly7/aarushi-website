import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Aarushi Jaitly · AI Safety Researcher & Founder'

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: '#0a0a0b',
          position: 'relative',
        }}
      >
        {/* glow */}
        <div
          style={{
            position: 'absolute',
            top: -120,
            right: -80,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(139,92,246,0.55) 0%, transparent 65%)',
            display: 'flex',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -140,
            left: -60,
            width: 460,
            height: 460,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(217,70,239,0.4) 0%, transparent 65%)',
            display: 'flex',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            color: '#a3e635',
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: 4,
            textTransform: 'uppercase',
            marginBottom: 28,
          }}
        >
          AI Safety · Policy · Product
        </div>

        <div
          style={{
            fontSize: 120,
            fontWeight: 800,
            color: 'white',
            lineHeight: 1,
            letterSpacing: -3,
          }}
        >
          Aarushi Jaitly
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: 42,
            color: '#a1a1aa',
            marginTop: 28,
            fontWeight: 500,
          }}
        >
          AI safety researcher. Builder. Founder.
        </div>
      </div>
    ),
    { ...size }
  )
}
