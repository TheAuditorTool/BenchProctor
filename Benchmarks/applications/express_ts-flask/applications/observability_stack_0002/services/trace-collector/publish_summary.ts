// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const publishSummary = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.body?.payload as string) || "";
  let cohort;
  try { cohort = JSON.parse(headline).value || ""; }
  catch (e) { cohort = String(headline); }
  const gauge = cohort.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + gauge + "</div>");
}
