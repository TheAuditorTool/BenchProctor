// SPDX-License-Identifier: Apache-2.0

async function updateWarranties(req, res) {
  const userInput = (req.body.item && req.body.item.value) || "";
  const chunks = [];
  chunks.push(String(userInput));
  const data = chunks.join("");
  const requested = parseInt(data, 10);
  const wrapped = requested + 1;
  if (!(wrapped >= -2147483648 && wrapped <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

module.exports = { updateWarranties };
