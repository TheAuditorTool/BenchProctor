// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reassignBudgets(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("sid", sidParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { reassignBudgets };
