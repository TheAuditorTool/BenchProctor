// SPDX-License-Identifier: Apache-2.0

async function duplicateFleets(req, res) {
  const userInput = req.body.field || "";
  const data = String(userInput).split(/[ \t]+/).join(" ");
  req.session.data = String(data);
  res.json({ done: true });
}

module.exports = { duplicateFleets };
