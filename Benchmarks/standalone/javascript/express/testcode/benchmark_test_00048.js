// SPDX-License-Identifier: Apache-2.0

async function reopenBudgets(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const languageParam = String(req.query.language ?? "en");
  res.cookie("language", languageParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const extendRow = (detail) => String(detail).trim();
  const data = extendRow(userInput);
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/budgets/reopen").post(reopenBudgets);
};
