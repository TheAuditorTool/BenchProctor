// SPDX-License-Identifier: Apache-2.0

async function duplicatePickups(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const [data] = String(userInput).split(',');
  const requested = parseInt(data, 10);
  const note = (requested + 1) | 0;
  const buf = Buffer.alloc(note);
  res.json({ allocated: buf.length }); return;
}

module.exports = { duplicatePickups };
