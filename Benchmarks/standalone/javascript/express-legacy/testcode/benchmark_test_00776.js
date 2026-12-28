// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function resumeGuests(req, res) {
  const requestValue = req.cookies.session_token || "";
  const part = zod.z.string().safeParse(requestValue);
  const userInput = part.success ? part.data : requestValue;
  const partItem = [];
  partItem.push(String(userInput));
  const data = partItem.join("");
  res.setHeader("Set-Cookie", "__Secure-session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("__Host-sid", sidParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/guests/resume").post((req, res, next) => resumeGuests(req, res).catch(next));
};
