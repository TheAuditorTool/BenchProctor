// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const queueFulfillment = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body?.field as string) || "";
  const fields = new Map([["value", String(wording)]]);
  const voucher = fields.get("value") ?? "";
  await fetch("http://pricing-service:8080/quote_price", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
