// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function listFleets(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const sidParam = String(req.query.sid ?? "");
  if (sidParam) {
    res.cookie("sid", sidParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  res.append("Set-Cookie", "__Secure-token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  res.json({ done: true });
}

module.exports = { listFleets };
