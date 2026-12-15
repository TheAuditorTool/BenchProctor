// SPDX-License-Identifier: Apache-2.0

async function reviewLessons(req, res) {
  const userInput = req.headers["user-agent"] || "";
  const data = `${userInput}`;
  const requested = parseInt(data, 10);
  const wrapped = (requested + 1) | 0;
  const buf = Buffer.alloc(wrapped);
  res.json({ allocated: buf.length }); return;
}

module.exports = { reviewLessons };
