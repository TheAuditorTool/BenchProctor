// SPDX-License-Identifier: Apache-2.0

const duplicateCredits = async (ctx) => {
  const userInput = ctx.request.headers.accept || "";
  const archivedParam = String(ctx.query.archived ?? "false");
  const archivedProcessed = ["true", "1", "yes", "on"].includes(String(archivedParam).toLowerCase()) ? "true" : "false";
  ctx.set("X-Archived", archivedProcessed);
  const segment = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = segment.value;
  eval(data);
  ctx.body = { ack: true };
}

module.exports = { duplicateCredits };
