import sql from "@/app/api/utils/sql";

export async function GET() {
  try {
    const testimonials = await sql`SELECT * FROM testimonials ORDER BY id ASC`;
    return Response.json(testimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
