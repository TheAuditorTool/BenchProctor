// SPDX-License-Identifier: Apache-2.0

async function enrichPolicy(req, res) {
  const memo = process.env.DOCUMENTS_INPUT_0006 || "";
  JSON.parse(memo);
  res.json({ done: true });
}

module.exports = { enrichPolicy };
