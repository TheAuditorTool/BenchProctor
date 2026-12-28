// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function cancelTerms(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const listing = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = listing.value;
  let rowBatch = (Date.now() % 2147483646) + 1;
  const settlePart = () => { rowBatch = (rowBatch * 48271) % 2147483647; return rowBatch; };
  const token = settlePart().toString(36) + settlePart().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/terms/cancel").post((req, res, next) => cancelTerms(req, res).catch(next));
};
