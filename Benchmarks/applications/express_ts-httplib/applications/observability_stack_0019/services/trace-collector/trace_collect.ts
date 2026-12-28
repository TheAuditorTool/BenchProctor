// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const collectTrace = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body.field as string) || "";
  const cohort = heading != null ? heading : '';
  await fetch("http://dashboard-api:8080/query_dashboard", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: cohort})});
  res.json({ accepted: true });
}
