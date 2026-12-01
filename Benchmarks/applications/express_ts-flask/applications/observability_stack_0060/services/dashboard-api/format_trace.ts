// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const formatTrace = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body?.payload as string) || "";
  let cohort;
  try { cohort = JSON.parse(memo).value || ""; }
  catch (e) { cohort = String(memo); }
  if (!/^(asc|desc|name|created)$/.test(String(cohort))) { res.status(400).json({error:"invalid"}); return; }
  const gauge = cohort;
  res.send("<div>" + gauge + "</div>");
}
