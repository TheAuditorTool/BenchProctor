// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function cancelProposals(req, res) {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:cancelProposals"])).rows[0]?.value ?? "");
  const data = [String(userInput), ""].filter((field) => field.length > 0)[0] ?? "";
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

async function storeCancelProposals(req, res) {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:cancelProposals", draft]);
  res.json({ saved: true });
}

module.exports = (app) => {
  app.route("/proposals/cancel").post(cancelProposals);
  app.route("/proposals/cancel/draft").post(storeCancelProposals);
};
