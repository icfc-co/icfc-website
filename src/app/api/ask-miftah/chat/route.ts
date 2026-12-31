import { answerQuestion, extractRequestBody, lastQuestion, translateAvailable } from "@/lib/ask-miftah/miftah-local-knowledge.server";

export const dynamic = "force-dynamic";
const languages = new Set(["en", "ar", "bn", "ur", "es", "fr", "tr"]);
const headers = { "Cache-Control": "no-store" };
function json(body: unknown, status = 200) { return Response.json(body, { status, headers }); }

export async function POST(request: Request) {
  // Fail closed unless explicitly enabled (same flag that shows the widget on the home page).
  if (process.env.NEXT_PUBLIC_ASK_MIFTAH_ENABLED !== "1") {
    return json({ error: "Ask Miftah is not enabled in this environment." }, 503);
  }
  const url = new URL(request.url);
  // Only accept requests from the ICFC site itself.
  const origin = request.headers.get("origin");
  if (origin && origin !== url.origin) return json({ error: "Request origin not allowed." }, 403);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return json({ error: "JSON required." }, 415);
  }
  const body = await extractRequestBody(request);
  if (!body || typeof body.languageCode !== "string" || !languages.has(body.languageCode)) {
    return json({ error: "Invalid request." }, 400);
  }
  if (body.action === "translate") {
    if (typeof body.answer !== "string" || body.answer.length > 5000 ||
        typeof body.question !== "string" || body.question.length > 2000) {
      return json({ error: "Invalid translation request." }, 400);
    }
    const result = translateAvailable([body.question, body.answer], body.languageCode);
    return result ? json({ question: result[0], answer: result[1] }) : json({ error: "Unsupported language." }, 400);
  }
  // Exactly one question is accepted; no previous chat history is transmitted.
  if (!Array.isArray(body.messages) || body.messages.length !== 1) return json({ error: "One question required." }, 400);
  const question = lastQuestion(body);
  if (!question) return json({ error: "Valid text question required." }, 400);
  return json({ answer: answerQuestion(question, body.languageCode) });
}
