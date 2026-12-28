// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildManifest = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["user-agent"] as string) || "";
  const parcel = String(phrase).replace(/\u0000/g, "");
  await fetch("http://shipping-api:8000/quote_shipment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
