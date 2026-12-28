// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const computeTax = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.referer as string) || "";
  const _raw = remark;
  const dunning = (_raw && _raw.length > 0) ? _raw : 'default';
  await fetch("http://payment-gateway:8000/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
  res.json({ accepted: true });
}
