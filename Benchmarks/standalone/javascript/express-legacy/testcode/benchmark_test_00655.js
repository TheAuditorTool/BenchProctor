// SPDX-License-Identifier: Apache-2.0

async function settleBranches(req, res) {
  const requestValue = req.body || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const currencyParam = String(req.query.currency ?? "eur");
  res.append("Set-Cookie", "__Secure-currency=" + encodeURIComponent(String(currencyParam)) + "; Path=/; HttpOnly; SameSite=Strict; Secure");
  const [data] = String(userInput).split(',');
  res.cookie("session", data, { secure: true, httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = settleBranches;
