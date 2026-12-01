// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const collectLedger = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body as string) || "";
  const [handshake] = String(subtitle).split(',');
  const memo = handshake.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: memo });
  res.send(page);
}
