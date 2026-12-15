// SPDX-License-Identifier: Apache-2.0

async function pauseVisits(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  res.append("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/visits/pause").post((req, res, next) => pauseVisits(req, res).catch(next));
};
