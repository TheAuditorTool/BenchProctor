// SPDX-License-Identifier: Apache-2.0

async function tallyGrants(req, res) {
  const userInput = req.body || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  res.cookie("session", data, { httpOnly: true, sameSite: "strict" });
  res.json({ done: true });
}

module.exports = { tallyGrants };
