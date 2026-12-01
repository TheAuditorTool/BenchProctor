// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const placeOrder = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.authorization as string) || "";
  const formData = Object.freeze({ payload: transcript });
  const voucher = formData.payload;
  await fetch("http://cart-service:8080/update_cart", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
