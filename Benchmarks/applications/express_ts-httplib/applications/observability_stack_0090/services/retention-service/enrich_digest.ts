// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const enrichDigest = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.params.id as string) || "";
  const gauge = decodeURIComponent(memo);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: gauge });
  res.send(page);
}
