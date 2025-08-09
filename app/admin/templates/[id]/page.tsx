export default function Page({ params }: { params: { id: string } }) {
  return (
    <section className="space-y-2">
      <h1 className="text-2xl font-bold">Admin: Template {params.id}</h1>
      <p className="text-sm opacity-80">Stub page</p>
    </section>
  );
}
