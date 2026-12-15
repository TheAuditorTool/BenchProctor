// SPDX-License-Identifier: Apache-2.0

async function scheduleMemberships(req, res) {
  const userInput = req.headers.accept || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  res.writeHead(200, { "Set-Cookie": "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = (app) => {
  app.route("/memberships/schedule").post((req, res, next) => scheduleMemberships(req, res).catch(next));
};
