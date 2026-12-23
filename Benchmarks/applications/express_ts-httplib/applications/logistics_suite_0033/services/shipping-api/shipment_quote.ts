// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const quoteShipment = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.headers["x-custom-header"] as string) || "";
  await fetch("http://tracking-service:8080/poll_tracking", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: excerpt})});
  res.json({ accepted: true });
}
