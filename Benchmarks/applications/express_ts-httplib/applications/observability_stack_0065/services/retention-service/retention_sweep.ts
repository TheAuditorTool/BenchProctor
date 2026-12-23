// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const sweepRetention = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-custom-header"] as string) || "";
  await fetch("http://log-shipper:8080/ship_log", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: heading})});
  res.json({ accepted: true });
}
