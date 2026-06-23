import type { Style } from "../types";

interface StyleSelectorProps {
  styles: Style[];
  selected: string;
  onSelect: (id: string) => void;
  disabled: boolean;
}

export default function StyleSelector({
  styles,
  selected,
  onSelect,
  disabled,
}: StyleSelectorProps) {
  return (
    <div className="style-selector">
      <h3>选择动漫风格</h3>
      <div className="style-grid">
        {styles.map((style) => (
          <button
            key={style.id}
            className={`style-card ${selected === style.id ? "active" : ""}`}
            onClick={() => onSelect(style.id)}
            disabled={disabled}
          >
            <span className="style-name">{style.name}</span>
            <span className="style-desc">{style.description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
