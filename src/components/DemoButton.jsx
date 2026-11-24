export function DemoButton({ label = "Book a Demo →", onClick }) {
  return (
    <button type="button" onClick={onClick} className="btn-demo">
      {label}
    </button>
  );
}