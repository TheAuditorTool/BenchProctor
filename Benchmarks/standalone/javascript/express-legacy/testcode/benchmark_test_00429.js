// SPDX-License-Identifier: Apache-2.0

async function extendDepartments(req, res) {
  const userInput = req.params.id || "";
  const data = decodeURIComponent(userInput);
  const token = String(data).slice(0, 8) + "-" + Math.floor(Math.random() * 1e12).toString(36);
  res.json({ token });
}

module.exports = { extendDepartments };
