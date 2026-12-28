// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const rotateReport = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body.payload as string) || "";
  const handshake = String(wording).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(handshake)) });
  res.send(page);
}
