// SPDX-License-Identifier: Apache-2.0

async function detailFulfillments(req, res) {
  const userInput = req.body || "";
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { detailFulfillments };
