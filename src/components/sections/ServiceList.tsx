/** Grid of parallel service areas used on the division pages (no numbering: the items are not steps). */
export function ServiceList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.title} className="bg-white p-8">
          <span className="block h-0.5 w-8 bg-gold" aria-hidden="true" />
          <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
          <p className="mt-3 leading-relaxed text-ink-muted">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
