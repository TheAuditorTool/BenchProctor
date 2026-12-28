// SPDX-License-Identifier: Apache-2.0

async function holdQuotes(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const Ajv = require("ajv");
  const part = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(part);
  const userInput = part.value;
  const data = `${userInput}`;
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = { holdQuotes };
