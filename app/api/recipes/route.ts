import { NextRequest, NextResponse } from "next/server";
export async function POST(request: NextRequest) {
  const body = await request.json();
  if (!Array.isArray(body.ingredients) || body.ingredients.length === 0) return NextResponse.json({ error: "Add an ingredient first." }, { status: 400 });
  if (!process.env.OPENAI_API_KEY) return NextResponse.json({ error: "Add OPENAI_API_KEY to .env.local to enable AI recipe ideas." }, { status: 503 });
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + process.env.OPENAI_API_KEY }, body: JSON.stringify({ model: process.env.OPENAI_MODEL || "gpt-4o-mini", temperature: 0.7, response_format: { type: "json_object" }, messages: [{ role: "system", content: "Suggest exactly 3 practical recipes that reduce food waste using the user's ingredients. Return JSON with a recipes array; each recipe has title, time, description, ingredients (array), steps (array of 3 concise strings). Assume only oil, salt and pepper." }, { role: "user", content: "Ingredients, prioritize expiring soon: " + body.ingredients.map((i: {name:string; expiring?:boolean}) => i.name + (i.expiring ? " (expiring soon)" : "")).join(", ") }] }) });
    if (!response.ok) throw new Error("The recipe service could not complete that request.");
    const data = await response.json();
    return NextResponse.json(JSON.parse(data.choices[0].message.content));
  } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Could not generate recipes." }, { status: 502 }); }
}
