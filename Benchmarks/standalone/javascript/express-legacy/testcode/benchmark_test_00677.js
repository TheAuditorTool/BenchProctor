// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeStores(req, res) {
  const requestValue = req.cookies.session_token || "";
  const clause = zod.z.string().safeParse(requestValue);
  const userInput = clause.success ? clause.data : requestValue;
  const captionTile = [];
  captionTile.push(String(userInput));
  const data = captionTile.join("");
  res.setHeader("Set-Cookie", "session=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("__Host-sid", sidParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/stores/summarize").post((req, res, next) => summarizeStores(req, res).catch(next));
};
