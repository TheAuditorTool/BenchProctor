// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function cancelQuotes(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const quote = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = quote.value;
  const domain = String(data).match(/@([A-Za-z0-9.-]+)$/)?.[1] ?? "";
  res.json({ domain }); return;
}

module.exports = (app) => {
  app.route("/quotes/cancel").post((req, res, next) => cancelQuotes(req, res).catch(next));
};
