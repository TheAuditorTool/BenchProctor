// SPDX-License-Identifier: Apache-2.0

async function pauseKits(req, res) {
  const userInput = req.body.multipart_field || "";
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.append("Set-Cookie", "__Host-session=" + encodeURIComponent(String(sessionParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(userInput)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/kits/pause").post((req, res, next) => pauseKits(req, res).catch(next));
};
