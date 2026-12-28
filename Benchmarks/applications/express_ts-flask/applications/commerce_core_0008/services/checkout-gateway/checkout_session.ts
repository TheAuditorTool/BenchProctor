// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const startCheckout = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers.referer as string) || "";
  const _raw = snippet;
  const voucher = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://returns-service:8000/request_return", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: voucher})});
  res.json({ accepted: true });
}
