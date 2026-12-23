export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // Handle root path
    if (url.pathname === '/') {
      return new Response(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Christmas 2026</title>
            <meta http-equiv="refresh" content="0; url=https://christmas2026-6ht.pages.dev">
          </head>
          <body>
            <p>Redirecting to Christmas 2026...</p>
          </body>
        </html>
      `, {
        headers: { 'Content-Type': 'text/html' }
      });
    }
    
    return env.ASSETS.fetch(request);
  }
};