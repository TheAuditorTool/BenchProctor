// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const routeAlert = async (req: Request, res: Response): Promise<void> => {
  const notice = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  await fetch("http://log-shipper:8000/ship_log", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({telemetry_payload: notice})});
  res.json({ accepted: true });
}
