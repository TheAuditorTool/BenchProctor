// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function settleCustomers(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Host-language", languageParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  const excerpt = String(userInput).split(',').filter((stripColumn) => stripColumn.length > 0);
  const data = excerpt.join(' ');
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("__Secure-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { settleCustomers };
