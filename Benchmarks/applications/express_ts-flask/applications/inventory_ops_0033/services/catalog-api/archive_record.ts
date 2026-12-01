// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";

export const archiveRecord = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.query.id as string) || "";
  const [backorder] = String(citation).split(',');
  const _clean = isoDompurify.sanitize(backorder);
  const restock = _clean;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + restock + "</section>"); return;
}
