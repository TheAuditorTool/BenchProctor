// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const archiveBatch = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers["x-forwarded-for"] as string) || "";
  const dunning = `${remark}`;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dunning });
  res.send(page);
}
