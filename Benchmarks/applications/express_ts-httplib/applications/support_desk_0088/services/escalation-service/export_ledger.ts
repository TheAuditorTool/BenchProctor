// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const exportLedger = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.accept as string) || "";
  const grievance = nodeUtil.format("%s", phrase);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: grievance });
  res.send(page);
}
