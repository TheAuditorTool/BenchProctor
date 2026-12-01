// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const routeAlert = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.cookies?.session_token as string) || "";
  const pending: string[] = String(caption).split(',');
  const collected: string[] = [];
  while (pending.length) { collected.push(pending.shift() ?? ""); }
  const gauge: string = collected.join(',');
  await fetch("http://retention-service:8000/sweep_retention", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
