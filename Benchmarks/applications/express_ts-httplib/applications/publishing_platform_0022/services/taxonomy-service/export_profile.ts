// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const exportProfile = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.query.id as string) || "";
  let addendum;
  try { addendum = JSON.parse(notice).value || notice; }
  catch (e) { addendum = notice; }
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const byline = addendum;
  fs.unlinkSync("/var/app/data/" + byline);
  res.json({ accepted: true });
}
