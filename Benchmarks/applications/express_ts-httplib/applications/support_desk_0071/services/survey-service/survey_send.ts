// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sendSurvey = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body.field as string) || "";
  let grievance;
  try { grievance = JSON.parse(memo).value || memo; }
  catch (e) { grievance = memo; }
  await fetch("http://knowledge-index:8080/search_knowledge", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
