// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyMacro = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.accept as string) || "";
  const tokens = String(passage).split(',').filter((t) => t.length > 0);
  const grievance = tokens.join(' ');
  await fetch("http://escalation-service:8000/raise_escalation", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({support_payload: grievance})});
  res.json({ accepted: true });
}
