// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const normalizeOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.payload as string) || "";
  const voucher = `${transcript}`;
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(voucher)) { res.status(400).json({error:"invalid"}); return; }
  const backorder = voucher;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
  res.send(page);
}
