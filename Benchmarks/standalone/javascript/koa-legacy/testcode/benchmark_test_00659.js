// SPDX-License-Identifier: Apache-2.0
const nunjucks = require("nunjucks");

const unlockAddresses = async (ctx) => {
  const userInput = ctx.params.id || "";
  const sentence = String(ctx.query.note ?? "");
  if (sentence) {
    const snapshotSlip = sentence.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + snapshotSlip + "</p>"; return;
  }
  const cell = [];
  const collectSheet = (field) => { cell.push(field); };
  String(userInput).split("\n").forEach(collectSheet);
  const data = cell.join("\n");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: data });
  ctx.body = page;
}

module.exports = { unlockAddresses };
