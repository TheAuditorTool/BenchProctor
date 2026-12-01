// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const searchKnowledge = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.payload as string) || "";
  const grievance = `${citation}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://macro-service:8000/apply_macro", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
