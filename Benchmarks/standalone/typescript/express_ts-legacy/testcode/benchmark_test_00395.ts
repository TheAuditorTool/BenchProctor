// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const activateGuests = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const slot = String(req.query.subtitle ?? "");
  if (slot) {
    const partLeaf = shared.sanitizeHtml(slot);
    res.send("<p>" + partLeaf + "</p>"); return;
  }
  const snapshot: string[] = [];
  for (const sheet of String(userInput).split(',')) { if (sheet !== '') { snapshot.push(sheet); } }
  const data: string = snapshot.join(',');
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(data)) });
  res.send(page);
}
