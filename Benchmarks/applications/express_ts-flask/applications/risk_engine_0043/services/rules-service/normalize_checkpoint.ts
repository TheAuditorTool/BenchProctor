// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const normalizeCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body?.payload as string) || "";
  let verdict;
  try { verdict = JSON.parse(notice).value || ""; }
  catch (e) { verdict = String(notice); }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: verdict });
  res.send(page);
}
