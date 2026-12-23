// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const dispatchCarrier = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers["user-agent"] as string) || "";
  const fields = new Map([["value", String(summary)]]);
  const parcel = fields.get("value") ?? "";
  await fetch("http://tracking-service:8080/poll_tracking", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
