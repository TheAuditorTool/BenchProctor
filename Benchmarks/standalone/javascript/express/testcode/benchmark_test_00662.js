// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const zod = require("zod");

async function submitTransfers(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(userInput);
  const contentPanel = Object.freeze({ payload: note, size: Buffer.byteLength(note) });
  if (contentPanel.size > 1048576) { throw new RangeError("payload too large"); }
  const data = contentPanel.payload;
  const caption = crypto.getCipherInfo(String(data));
  if (caption) {
    const keyLength = caption.keyLength;
    res.json({ keyLength }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
}

module.exports = { submitTransfers };
