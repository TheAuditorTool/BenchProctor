// SPDX-License-Identifier: Apache-2.0
const http = require("http");
const zod = require("zod");

async function rateExpenses(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  http.get(data);
  res.json({ done: true });
}

module.exports = rateExpenses;
