// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function reserveBatches(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const urandomFd = fs.openSync("/dev/urandom", "r");
  const entropyBytes = Buffer.alloc(16);
  fs.readSync(urandomFd, entropyBytes, 0, 16, null);
  fs.closeSync(urandomFd);
  const token = Array.from(entropyBytes, (b) => alphabet[b % alphabet.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reserveBatches };
