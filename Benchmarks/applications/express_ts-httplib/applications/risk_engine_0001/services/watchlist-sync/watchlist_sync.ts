// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const syncWatchlist = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.query.id as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const grievance: string = lines.join("\n");
  await fetch("http://decision-log:8080/record_decision", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({risk_payload: grievance})});
  res.json({ accepted: true });
}
