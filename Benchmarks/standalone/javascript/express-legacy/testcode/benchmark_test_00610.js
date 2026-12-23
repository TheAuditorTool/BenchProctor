// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeItineraries(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const sentence = userInput;
  const data = (sentence && sentence.length > 0) ? sentence : 'default';
  const memoBlock = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const snapshot = memoBlock.get(String(data));
  if (snapshot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.location(String(snapshot)).sendStatus(303); return;
}

module.exports = (app) => {
  app.route("/itineraries/summarize").post((req, res, next) => summarizeItineraries(req, res).catch(next));
};
