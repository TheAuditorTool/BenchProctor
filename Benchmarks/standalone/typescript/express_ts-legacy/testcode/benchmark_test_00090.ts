// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

const priceLots = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const noteParam = String(req.query.note ?? "");
  if (noteParam) {
    const noteProcessed = noteParam.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    res.send("<p>" + noteProcessed + "</p>"); return;
  }
  const data = userInput != null ? userInput : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: data });
  res.send(page);
}

export default priceLots;
