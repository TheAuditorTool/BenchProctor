// SPDX-License-Identifier: Apache-2.0

async function reopenTrips(req, res) {
  const userInput = req.body || "";
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.append("Set-Cookie", "__Host-token=" + encodeURIComponent(String(tokenParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  const [data] = String(userInput).split(',');
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/trips/reopen").post(reopenTrips);
};
