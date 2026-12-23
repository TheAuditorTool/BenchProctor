// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailContacts(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const languageParam = String(req.query.language ?? "en");
  res.cookie("__Host-language", languageParam, { path: "/", secure: true, httpOnly: true, sameSite: "strict" });
  const topic = String(userInput).split(',').filter((topicRecord) => topicRecord.length > 0);
  const data = topic.join(' ');
  const { serialize } = require("cookie");
  res.append(
    "Set-Cookie",
    serialize("session", String(data), { path: "/", httpOnly: true, sameSite: "strict" }),
  );
  res.json({ done: true });
}

module.exports = { detailContacts };
