// SPDX-License-Identifier: Apache-2.0

async function batchInvoices(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const summary = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(summary);
  const userInput = summary.value;
  const data = `${userInput}`;
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = batchInvoices;
