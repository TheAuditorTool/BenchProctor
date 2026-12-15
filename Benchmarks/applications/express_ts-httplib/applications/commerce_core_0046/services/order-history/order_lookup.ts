// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const lookupOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.body.field as string) || "";
  const voucher = decodeURIComponent(transcript);
  await fetch("http://checkout-gateway:8080/start_checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
