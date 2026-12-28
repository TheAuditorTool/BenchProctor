// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const configureSample = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  const _raw = heading;
  const cohort = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://alert-router:8000/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
  res.json({ accepted: true });
}
