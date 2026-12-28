// SPDX-License-Identifier: Apache-2.0

const activateAppointments = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const panel = String(ctx.query.headline ?? "");
  if (panel) {
    const snapshotPiece = panel.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + snapshotPiece + "</p>"; return;
  }
  const [data] = String(userInput).split(',');
  const processed = data.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: processed });
  ctx.body = page;
}

module.exports = { activateAppointments };
