// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const zod = require("zod");

async function restoreSubscriptions(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "1";
  https.get("https://api.node.internal/data?q=" + encodeURIComponent(String(data)));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/subscriptions/restore").post(restoreSubscriptions);
};
