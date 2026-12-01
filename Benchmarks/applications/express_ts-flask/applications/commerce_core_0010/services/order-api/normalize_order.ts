// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const normalizeOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.cookies?.session_token as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const voucher: string = normalize(transcript);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: voucher });
  res.send(page);
}
