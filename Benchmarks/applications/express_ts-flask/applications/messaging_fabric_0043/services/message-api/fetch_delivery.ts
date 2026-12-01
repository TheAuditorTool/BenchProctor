// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const fetchDelivery = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.cookies?.session_token as string) || "";
  const bulletin = String(caption).replace(/\u0000/g, "");
  const note = bulletin.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: note });
  res.send(page);
}
