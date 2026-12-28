// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const shopRate = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-host"] as string) || "";
  const tokens = String(caption).split(',').filter((t) => t.length > 0);
  const consignment = tokens.join(' ');
  await fetch("http://address-validator:8000/validate_address", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
  res.json({ accepted: true });
}
