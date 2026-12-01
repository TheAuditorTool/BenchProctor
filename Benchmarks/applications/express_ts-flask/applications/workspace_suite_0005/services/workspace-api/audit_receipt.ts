// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const auditReceipt = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  const tokens = String(citation).split(',').filter((t) => t.length > 0);
  const snippet = tokens.join(' ');
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: snippet });
  res.send(page);
}
