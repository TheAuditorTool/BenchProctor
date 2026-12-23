// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function splitPayouts(req, res) {
  const requestValue = req.body || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = String(userInput);
  let data;
  switch (caption.startsWith('{') ? 'json' : 'text') {
    case 'json': data = caption.normalize('NFC'); break;
    default: data = caption; break;
  }
  const rowItem = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await fetch(String(rowItem), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/payouts/split").post((req, res, next) => splitPayouts(req, res).catch(next));
};
