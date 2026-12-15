// SPDX-License-Identifier: Apache-2.0
const { passthrough } = require("./shared");

async function validateThreshold(req, res) {
  const footnote = req.body.multipart_field || "";
  const montage = passthrough(footnote);
  const axios = require("axios");
  await axios.head(String(montage), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { validateThreshold };
