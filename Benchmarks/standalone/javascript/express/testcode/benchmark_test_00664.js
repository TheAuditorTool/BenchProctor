// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function mergePayouts(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = `${userInput}`;
  const token = Date.now().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/payouts/merge").post(mergePayouts);
};
