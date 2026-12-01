// SPDX-License-Identifier: Apache-2.0

async function BenchmarkTest00054(req, res) {
  const userInput = (req.files && req.files[0] && req.files[0].originalname) || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const _coerced = parseFloat(String(data));
  const parsedNum = _coerced;
  req.app.locals.announcement = String(parsedNum);
  res.json({ done: true });
}

module.exports = { BenchmarkTest00054 };
