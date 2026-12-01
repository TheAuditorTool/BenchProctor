// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const startCheckout = async (req: Request, res: Response): Promise<void> => {
  const summary = process.env.ORDERS_INPUT_0051 || "";
  const transform = (v: string): string => v.trim();
  const voucher: string = transform(summary);
  await fetch("http://promo-service:8000/apply_promo", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
