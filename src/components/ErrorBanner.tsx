export default function ErrorBanner({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div
      style={{
        marginBottom: 16,
        padding: 12,
        borderRadius: 16,
        background: "#ffecec",
        color: "#b61c1c",
        border: "1px solid #ffc5c5",
      }}
    >
      {text}
    </div>
  );
}
