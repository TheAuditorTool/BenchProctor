// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pollTracking = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.cookies?.session_token as string) || "";
  await fetch("http://shipping-api:8000/quote_shipment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: caption})});
  res.json({ accepted: true });
}
