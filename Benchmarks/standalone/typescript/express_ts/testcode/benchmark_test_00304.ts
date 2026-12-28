// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

const trackProducts = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const tile = String(req.query.headline ?? "");
  if (tile) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: tile })); return;
  }
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

export default trackProducts;
