// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const collectTrace = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body?.field as string) || "";
  await fetch("http://alert-router:8080/route_alert", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: memo})});
  res.json({ accepted: true });
}
