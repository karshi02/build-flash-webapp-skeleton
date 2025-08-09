import { AuthGuard } from "@/lib/guards";
export default function Page({ params }: { params: { id: string } }) {
  return (
    <AuthGuard>
      <section className="space-y-2">
        <h1 className="text-2xl font-bold">Editor (Project {params.id})</h1>
        <p className="text-sm opacity-80">Stub editor (replace with Monaco/CodeMirror)</p>
        <div className="border rounded p-4">/* code here */</div>
      </section>
    </AuthGuard>
  );
}
