// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const queueFulfillment = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.params.id as string) || "";
  const _raw = heading;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://cart-service:8080/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
