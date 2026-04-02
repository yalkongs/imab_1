import { useState } from 'react'

const DESIGNS = [
  { id: 'design_01', name: '더 핑크', color: '#FF0080', image: 'https://images.unsplash.com/photo-1613243555988-441166d4d6fd?w=400&q=80' },
  { id: 'design_02', name: '더 블랙', color: '#111111', image: 'https://images.unsplash.com/photo-1508612761958-e931d843bdd5?w=400&q=80' },
  { id: 'design_03', name: '에코 그린', color: '#10B981', image: 'https://images.unsplash.com/photo-1550985543-f47f38aeee65?w=400&q=80' },
]

export default function CardDesignPickerCard({ onSelect }) {
  const [selected, setSelected] = useState(null)

  return (
    <div className="ui-card enrollment-card animate-slide-up">
      <div className="enrollment-header">
        <span className="enrollment-title">카드 디자인 선택</span>
        <span className="enrollment-step">나머지는 제가 다 채워뒀어요!</span>
      </div>
      <div className="design-grid">
        {DESIGNS.map((d) => (
          <button
            key={d.id}
            className={`design-item ${selected === d.id ? 'selected' : ''}`}
            onClick={() => {
              setSelected(d.id)
              onSelect?.(d.name)
            }}
          >
            <div className="design-preview" style={{ backgroundColor: d.color }}>
              <div className="design-chip" />
            </div>
            <span className="design-name">{d.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
