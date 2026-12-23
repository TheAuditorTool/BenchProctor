// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function submitQuotes(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const note = new URLSearchParams(String(data)).get("token");
  if (note !== null) {
    const phraseStack = note.trim();
    res.json({ token: phraseStack }); return;
  } else { res.status(400).json({ error: "token missing" }); return; }
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/quotes/submit").post((req, res, next) => submitQuotes(req, res).catch(next));
};
