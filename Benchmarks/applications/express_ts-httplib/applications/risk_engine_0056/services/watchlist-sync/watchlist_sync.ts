// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWatchlist = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.headers["user-agent"] as string) || "";
  await fetch("http://decision-log:8080/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: tagline})});
  res.json({ accepted: true });
}
