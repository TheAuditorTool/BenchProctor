// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createLabel = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.multipart_field as string) || "";
  const payload = { get value() { return passage; } };
  const parcel = payload.value;
  await fetch("http://rate-shopper:8000/shop_rate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
  res.json({ accepted: true });
}
