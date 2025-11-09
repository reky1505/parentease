export default function Section(props: { title: string; subtitle?: string; children?: React.ReactNode }) {
  return (
    <section className="space-y-2">
      <h2 className="text-xl font-semibold">{props.title}</h2>
      {props.subtitle && <p className="text-slate-600">{props.subtitle}</p>}
      {props.children}
    </section>
  );
}
