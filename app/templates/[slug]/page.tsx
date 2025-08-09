export default function Page({ params }: { params: { slug: string } }) {
  return (
    <section className="space-y-2">
      <h1 className="text-2xl font-bold">Template Detail: {params.slug}</h1>
      <p className="text-sm opacity-80">Stub page</p>
    </section>
  );
}
