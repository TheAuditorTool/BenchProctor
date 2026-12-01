// SPDX-License-Identifier: Apache-2.0

async function normalizeMacro(req, res) {
  const blurb = (req.files && req.files[0] && req.files[0].originalname) || "";
  const inquiry = String(blurb).replace(/\u0000/g, "");
  JSON.parse(inquiry);
  res.json({ done: true });
}

module.exports = { normalizeMacro };
