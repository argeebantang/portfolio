import { ImageResponse } from 'next/og'
import { hero, site } from '@/content/profile'

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  const grid = 'linear-gradient(to right, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.07) 1px, transparent 1px)'
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#0b0d12', backgroundImage: grid, backgroundSize: '64px 64px', color: '#f3f2ed' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div style={{ width: 56, height: 56, borderRadius: 28, background: '#ff5a1f', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, color: '#0b0d12' }}>AB</div>
          <div style={{ fontSize: 28, color: '#a3a9b6' }}>{`${site.role} · ${site.location}`}</div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 1040 }}>
          {`${hero.headline.before}${hero.headline.emphasis}${hero.headline.after}`}
        </div>
        <div style={{ display: 'flex', fontSize: 34, fontWeight: 600 }}>{site.name}</div>
      </div>
    ),
    size,
  )
}
