// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";

export const resumePayouts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(req.query.headline ?? "");
  if (note) {
    const topicColumn = note.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + topicColumn + "</p>"); return;
  }
  function tidyItem(chunk: string): string { return chunk.normalize("NFC"); }
  const data: string = tidyItem(userInput);
  res.send("<div>" + data + "</div>");
}
