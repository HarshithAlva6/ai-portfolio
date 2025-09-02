import { NextResponse } from "next/server";

export async function POST(req) {
  const { query, variables } = await req.json();
  const res = await fetch("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Referer": "https://leetcode.com/",
      "Origin": "https://leetcode.com"
    },
    body: JSON.stringify({ query, variables })
  });
  const data = await res.json();
  return NextResponse.json(data);
}
