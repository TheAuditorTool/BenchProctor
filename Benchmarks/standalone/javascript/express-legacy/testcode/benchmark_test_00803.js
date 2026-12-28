// SPDX-License-Identifier: Apache-2.0

async function finalizeJobs(req, res) {
  const userInput = (req.body.variables && req.body.variables.input) || "";
  function prepareLeaf(slot) { return String(slot).normalize("NFC"); }
  const data = prepareLeaf(userInput);
  req.app.locals.announcement = String(data);
  res.json({ done: true });
}

module.exports = { finalizeJobs };
