// SPDX-License-Identifier: Apache-2.0

async function suspendClaims(req, res) {
  const userInput = req.body || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (inputException) { data = userInput; }
  res.writeHead(200, { "Set-Cookie": "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure", "Content-Type": "application/json" }).end(JSON.stringify({ saved: true })); return;
}

module.exports = (app) => {
  app.route("/claims/suspend").post((req, res, next) => suspendClaims(req, res).catch(next));
};
