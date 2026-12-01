// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const routeAlert = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-for"] as string) || "";
  const parts: string[] = [];
  for (const token of String(caption).split(',')) { parts.push(token); }
  const gauge: string = parts.join(',');
  await fetch("http://retention-service:8080/sweep_retention", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
