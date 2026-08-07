import { NextResponse } from "next/server";

// In-memory store to simulate persistence for this demo/assignment.
// In production this would write to a database (e.g. Postgres via Prisma)
// or forward to a CRM (HubSpot/Salesforce) webhook.
const leads: Array<{
  name: string;
  workEmail: string;
  company: string;
  teamSize: string;
  receivedAt: string;
}> = [];

export async function POST(request: Request) {
  const body = await request.json();
  const { name, workEmail, company, teamSize } = body ?? {};

  if (!name || !workEmail || !company) {
    return NextResponse.json(
      { ok: false, error: "Name, work email, and company are required." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(workEmail)) {
    return NextResponse.json(
      { ok: false, error: "Enter a valid work email." },
      { status: 400 }
    );
  }

  leads.push({
    name,
    workEmail,
    company,
    teamSize: teamSize ?? "Not specified",
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true, message: "Request received." });
}

export async function GET() {
  // Lets you sanity-check submissions during local development.
  return NextResponse.json({ count: leads.length, leads });
}
