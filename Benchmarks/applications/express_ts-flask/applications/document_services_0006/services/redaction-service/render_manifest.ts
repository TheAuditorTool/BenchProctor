// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const renderManifest = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body?.payload as string) || "";
  let addendum;
  try { addendum = JSON.parse(memo).value || ""; }
  catch (e) { addendum = String(memo); }
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: addendum });
  res.send(page);
}
