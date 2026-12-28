// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approveContracts(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const sessionParam = String(req.query.session ?? "");
  if (sessionParam) {
    res.cookie("__Secure-session", sessionParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  const column = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = column.value;
  res.append("Set-Cookie", "token=" + encodeURIComponent(String(data)) + "; Path=/; HttpOnly; SameSite=Strict");
  res.json({ done: true });
}

module.exports = { approveContracts };
