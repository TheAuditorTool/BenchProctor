// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const normalizeBatch = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.params.id as string) || "";
  const tokens = String(summary).split(',').filter((t) => t.length > 0);
  const voucher = tokens.join(' ');
  const backorder = isoDompurify.sanitize(marked.parse(voucher) as string);
  res.send("<div>" + backorder + "</div>");
}
