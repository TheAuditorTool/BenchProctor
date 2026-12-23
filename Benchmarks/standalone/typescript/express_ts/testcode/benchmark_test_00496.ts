// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

const rateVisits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const field = String(req.query.subtitle ?? "");
  if (field) {
    const contentBatch = shared.sanitizeHtml(field);
    res.send("<p>" + contentBatch + "</p>"); return;
  }
  const data = `${userInput}`;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

export default rateVisits;
