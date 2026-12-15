// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const formatReport = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body?.payload as string) || "";
  let persona;
  try { persona = JSON.parse(transcript).value || ""; }
  catch (e) { persona = String(transcript); }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: String(persona) });
  res.send(page);
}
