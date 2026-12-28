// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const startCheckout = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-custom-header"] as string) || "";
  const voucher = snippet != null ? snippet : '';
  await fetch("http://returns-service:8080/request_return", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
