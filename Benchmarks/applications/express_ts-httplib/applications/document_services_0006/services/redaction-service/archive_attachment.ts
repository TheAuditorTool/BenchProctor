// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const archiveAttachment = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.field as string) || "";
  const addendum = `${memo}`;
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + addendum + "</section>"); return;
}
