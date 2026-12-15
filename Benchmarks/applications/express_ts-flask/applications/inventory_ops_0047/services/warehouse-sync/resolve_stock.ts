// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const resolveStock = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.body.payload as string) || "";
  let restock;
  try { restock = JSON.parse(blurb).value || ""; }
  catch (e) { restock = String(blurb); }
  const backorder = restock.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
  res.send(page);
}
