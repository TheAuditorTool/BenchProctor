// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const configureSample = async (req: Request, res: Response): Promise<void> => {
  const tagline = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const fields = new Map([["value", String(tagline)]]);
  const gauge = fields.get("value") ?? "";
  await fetch("http://alert-router:8000/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: gauge})});
  res.json({ accepted: true });
}
