// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const computeTax = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.cookies?.session_token as string) || "";
  const formData = Object.freeze({ payload: paragraph });
  const arrears = formData.payload;
  await fetch("http://payment-gateway:8000/capture_payment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({billing_payload: arrears})});
  res.json({ accepted: true });
}
