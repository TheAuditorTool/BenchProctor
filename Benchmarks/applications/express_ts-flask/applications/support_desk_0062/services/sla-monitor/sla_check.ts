// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const checkSla = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.query.id as string) || "";
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://support-api:8000/create_ticket", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: blurb})});
  res.json({ accepted: true });
}
