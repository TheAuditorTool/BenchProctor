// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const computeTax = async (req: Request, res: Response): Promise<void> => {
  const remark = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
  const dunning = `${remark}`;
  await fetch("http://payment-gateway:8080/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: dunning})});
  res.json({ accepted: true });
}
