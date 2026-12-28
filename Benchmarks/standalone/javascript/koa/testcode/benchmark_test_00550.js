// SPDX-License-Identifier: Apache-2.0

const rateAppointments = async (ctx) => {
  const userInput = ctx.request.headers["x-custom-header"] || "";
  const listing = String(ctx.query.headline ?? "");
  if (listing) {
    const recordPanel = listing.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    ctx.body = "<p>" + recordPanel + "</p>"; return;
  }
  const [data] = String(userInput).split(',');
  const Handlebars = require("handlebars");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: data });
  ctx.body = page;
}

module.exports = { rateAppointments };
