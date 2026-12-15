// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const annotatePromotion = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.referer as string) || "";
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(transcript)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = transcript;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
  res.send(page);
}
