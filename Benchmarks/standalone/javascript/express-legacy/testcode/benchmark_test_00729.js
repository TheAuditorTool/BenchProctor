// SPDX-License-Identifier: Apache-2.0

async function scheduleBatches(req, res) {
  const userInput = req.headers.accept || "";
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("__Host-sid", sidParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  }
  const data = userInput != null ? userInput : '';
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/batches/schedule").post((req, res, next) => scheduleBatches(req, res).catch(next));
};
