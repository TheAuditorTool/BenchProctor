// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function pausePartners(req, res) {
  const requestValue = req.body.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

module.exports = (app) => {
  app.route("/partners/pause").post((req, res, next) => pausePartners(req, res).catch(next));
};
