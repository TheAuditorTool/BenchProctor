// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const scoreAnomaly = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.query.id as string) || "";
  const parts: string[] = [];
  for (const token of String(snippet).split(',')) { if (token !== '') { parts.push(token); } }
  const gauge: string = parts.join(',');
  await fetch("http://trace-collector:8080/collect_trace", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
