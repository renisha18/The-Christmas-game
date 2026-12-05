export const MAX_DARES = 10;
export const MAX_LEN = 280;

// Trimmed, non-empty dares (empty rows are ignored).
export const cleanDares = (texts) => texts.map((t) => t.trim()).filter(Boolean);

// Shared dare editor (admin card + member modal). Controlled: parent owns `texts` and the confirm/send step.
export default function DareComposer({ texts, setTexts, onReview, disabled = false, error = "" }) {
  const update = (i, v) => setTexts(texts.map((t, j) => (j === i ? v : t)));
  const remove = (i) => setTexts(texts.filter((_, j) => j !== i));
  const add = () => texts.length < MAX_DARES && setTexts([...texts, ""]);

  return (
    <div className="dare-composer form">
      {texts.map((t, i) => (
        <div className="dare-row" key={i}>
          <label>
            <span className="dare-row-label">Dare {i + 1}</span>
            <textarea rows={3} maxLength={MAX_LEN} value={t} disabled={disabled} onChange={(e) => update(i, e.target.value)} />
          </label>
          <span className="muted char-count">{t.length}/{MAX_LEN}</span>
          {texts.length > 1 && (
            <button type="button" className="outline dare-remove" onClick={() => remove(i)} aria-label={`Remove dare ${i + 1}`}>&times;</button>
          )}
        </div>
      ))}
      {texts.length < MAX_DARES && (
        <button type="button" className="outline" onClick={add} disabled={disabled}>+ Add another dare</button>
      )}
      {error && <p className="error" role="alert">{error}</p>}
      <button type="button" disabled={disabled} onClick={onReview}>Send</button>
    </div>
  );
}
