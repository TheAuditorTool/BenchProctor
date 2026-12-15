// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approveVouchers(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || ""; }
  catch (e) { data = String(userInput); }
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("__Host-session", String(data), { path: "/", httpOnly: true, sameSite: "strict", secure: true }),
  );
  res.json({ done: true });
}

module.exports = { approveVouchers };
