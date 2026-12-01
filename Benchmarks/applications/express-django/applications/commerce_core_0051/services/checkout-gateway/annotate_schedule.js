// SPDX-License-Identifier: Apache-2.0

async function annotateSchedule(req, res) {
  const summary = req.headers.referer || "";
  const capture = (v) => () => String(v).trim();
  const readInput = capture(summary);
  const voucher = readInput();
  JSON.parse(voucher);
  res.json({ done: true });
}

module.exports = { annotateSchedule };
