/**
 * Communicates with the local Node.js proxy server (server.js)
 * Keeps API key secure and avoids CORS issues.
 */

export const generateAI = async (prompt) => {
  if (!prompt || typeof prompt !== "string" || prompt.trim() === "") {
    console.error("generateAI Error: Prompt is empty.");
    return "AI request cancelled: Empty prompt.";
  }

  try {
    const res = await fetch("http://localhost:5000/api/ai", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt: prompt.trim() }),
    });

    // 🔥 HANDLE RATE LIMIT CLEANLY
    if (res.status === 429) {
      const retryAfter = res.headers.get("retry-after") || 30;
      return `⚠️ Daily AI quota exceeded. Please wait ${retryAfter} seconds or try again tomorrow.`;
    }

    if (!res.ok) {
      let errorMessage = `Server Error (${res.status})`;

      try {
        const errorData = await res.json();
        errorMessage =
          errorData?.error?.message ||
          errorData?.message ||
          JSON.stringify(errorData);
      } catch {
        try {
          errorMessage = await res.text();
        } catch {}
      }

      throw new Error(errorMessage);
    }

    const data = await res.json();

    // ✅ SAFE RESPONSE PARSING
    const aiText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!aiText) {
      console.warn("Gemini returned unexpected structure:", data);
      return "AI returned empty or malformed response.";
    }

    return aiText.trim();

  } catch (err) {
    console.error("Frontend generateAI Exception:", err);

    if (err.message.includes("Failed to fetch")) {
      return "❌ Cannot connect to backend server. Make sure 'node server.js' is running on port 5000.";
    }

    return `⚠️ AI Uplink Failure: ${err.message}`;
  }
};