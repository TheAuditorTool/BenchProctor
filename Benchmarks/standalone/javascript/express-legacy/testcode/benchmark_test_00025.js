// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");

async function extendTransfers(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const extent = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token: extent }); return;
}

module.exports = (app) => {
  app.route("/transfers/extend").post((req, res, next) => extendTransfers(req, res).catch(next));
};
