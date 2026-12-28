// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const recordDecision = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.body.field as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const grievance: string = normalize(remark);
  await fetch("http://watchlist-sync:8080/sync_watchlist", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
