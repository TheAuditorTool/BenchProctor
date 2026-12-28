// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function holdVouchers(req, res) {
  const requestValue = req.headers.host || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const segmentPart = [];
  const settleLine = (topicExtent) => { segmentPart.push(topicExtent); };
  String(userInput).split("\n").forEach(settleLine);
  const data = segmentPart.join("\n");
  const fingerprint = crypto.createHmac("sha256", process.env.DIGEST_KEY ?? "").update(String(data)).digest("hex");
  res.json({ fingerprint }); return;
}

module.exports = (app) => {
  app.route("/vouchers/hold").post((req, res, next) => holdVouchers(req, res).catch(next));
};
