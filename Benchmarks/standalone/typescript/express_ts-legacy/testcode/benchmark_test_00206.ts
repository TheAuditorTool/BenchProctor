// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import isoDompurify from "isomorphic-dompurify";
import * as nunjucks from "nunjucks";

export const publishTickets = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const sheet = String(req.query.subtitle ?? "");
  if (sheet) {
    const slotRecord = shared.sanitizeHtml(sheet);
    res.send("<p>" + slotRecord + "</p>"); return;
  }
  const snapshot: string[] = [];
  for (const record of String(userInput).split(',')) { if (record !== '') { snapshot.push(record); } }
  const data: string = snapshot.join(',');
  const processed = isoDompurify.sanitize(String(data));
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(processed)) });
  res.send(page);
}
