export async function GET() {
  return new Response(JSON.stringify({ ok: true, msg: "Hello from API route" }), { headers: { "content-type": "application/json" }});
}
