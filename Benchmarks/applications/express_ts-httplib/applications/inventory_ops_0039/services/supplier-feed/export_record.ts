// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const exportRecord = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-forwarded-for"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const backorder: string = normalize(snippet);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: backorder });
  res.send(page);
}
