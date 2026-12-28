// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function suspendGuests(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.append("Set-Cookie", "__Host-sid=" + encodeURIComponent(String(sidParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  }
  function arrangePanel(excerpt) { return String(excerpt).normalize("NFC"); }
  const data = arrangePanel(userInput);
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/guests/suspend").post(suspendGuests);
};
