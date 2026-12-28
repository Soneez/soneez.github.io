export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Handle form submissions sent to /api/submit
    if (request.method === "POST" && url.pathname === "/api/submit") {
      try {
        const data = await request.json();
        await env.DB.prepare(
          "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)"
        )
          .bind(data.name, data.email, data.message)
          .run();

        return new Response(JSON.stringify({ success: true }), {
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    // Serve your static website files for all other requests
    return env.ASSETS.fetch(request);
  }
};
