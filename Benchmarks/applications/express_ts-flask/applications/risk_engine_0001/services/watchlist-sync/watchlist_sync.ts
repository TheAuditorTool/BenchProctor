// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWatchlist = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const grievance = String(heading).split(/[ \t]+/).join(" ");
  await fetch("http://decision-log:8000/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
