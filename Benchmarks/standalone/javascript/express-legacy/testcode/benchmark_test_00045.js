// SPDX-License-Identifier: Apache-2.0

async function reopenReturns(req, res) {
  const userInput = req.headers.host || "";
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.cookie("__Secure-session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/returns/reopen").post((req, res, next) => reopenReturns(req, res).catch(next));
};
