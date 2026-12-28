// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function extendParcels(req, res) {
  const requestValue = req.headers.accept || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const caption = new Map([["basic", { quota: 10 }], ["team", { quota: 50 }], ["enterprise", { quota: 500 }]]);
  const { quota: sampleSlip } = caption.get(String(userInput));
  res.json({ quota: sampleSlip }); return;
}

module.exports = { extendParcels };
