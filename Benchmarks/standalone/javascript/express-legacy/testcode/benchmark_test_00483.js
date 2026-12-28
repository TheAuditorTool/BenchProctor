// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function resumeBatches(req, res) {
  const requestValue = req.headers.referer || "";
  const userInput = joi.string().validate(requestValue).value;
  const tokenParam = String(req.query.token ?? "");
  if (tokenParam) {
    res.cookie("__Secure-token", tokenParam, { secure: true, httpOnly: true, sameSite: "strict" });
  }
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { resumeBatches };
