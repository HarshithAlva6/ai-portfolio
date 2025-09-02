import { NextResponse } from "next/server";

// IMPORTANT: Set your GitHub token in the environment variable GITHUB_TOKEN
// e.g., in .env.local: GITHUB_TOKEN=ghp_xxx

export async function POST(req) {
  const { query, variables } = await req.json();
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    return NextResponse.json({ error: "GitHub token not set" }, { status: 500 });
  }
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({ query, variables })
  });
  const data = await res.json();
  return NextResponse.json(data);
}
