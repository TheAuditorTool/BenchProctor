// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

async function estimateTrainings(req, res) {
  const userInput = req.headers["x-custom-header"] || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: processed });
  res.send(page);
}

module.exports = { estimateTrainings };
