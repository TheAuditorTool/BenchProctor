// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function settleCourses(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const currencyParam = String(req.query.currency ?? "eur");
  res.cookie("currency", currencyParam, { secure: true, httpOnly: true, sameSite: "strict" });
  const summary = String(userInput);
  let data;
  switch (summary.startsWith('{') ? 'json' : 'text') {
    case 'json': data = summary.normalize('NFC'); break;
    default: data = summary; break;
  }
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { settleCourses };
