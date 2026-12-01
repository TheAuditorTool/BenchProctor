// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";

export const reconcileLedger = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers["x-custom-header"] as string) || "";
  const transform = (v: string): string => v.trim();
  const backorder: string = transform(paragraph);
  const voucher = isoDompurify.sanitize(marked.parse(backorder) as string);
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: voucher });
  res.send(page);
}
