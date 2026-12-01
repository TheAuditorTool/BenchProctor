// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const shipLog = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.payload as string) || "";
  const parts: string[] = [];
  for (const token of String(subtitle).split(',')) { parts.push(token); }
  const gauge: string = parts.join(',');
  await fetch("http://alert-router:8000/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
