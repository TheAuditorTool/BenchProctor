// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const renderThreshold = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.query.id as string) || "";
  const inquiry = nodeUtil.format("%s", transcript);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: inquiry });
  res.send(page);
}
