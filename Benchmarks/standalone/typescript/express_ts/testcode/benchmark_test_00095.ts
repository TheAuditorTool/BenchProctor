// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const pinAgreements = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const sample = String(req.query.headline ?? "");
  if (sample) {
    res.send(nunjucks.renderString('<p class="note">{{ note }}</p>', { note: sample })); return;
  }
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}
