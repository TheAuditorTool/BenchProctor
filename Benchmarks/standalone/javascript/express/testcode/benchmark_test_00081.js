// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function summarizeAllocations(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = strip.value;
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

module.exports = (app) => {
  app.route("/allocations/summarize").post(summarizeAllocations);
};
