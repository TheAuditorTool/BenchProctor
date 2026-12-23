// SPDX-License-Identifier: Apache-2.0

async function restoreShifts(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const [data] = String(userInput).split(',');
  const requested = parseInt(data, 10);
  const note = requested + 1;
  if (!(note >= -2147483648 && note <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const buf = Buffer.alloc(note);
  res.json({ allocated: buf.length }); return;
}

module.exports = { restoreShifts };
