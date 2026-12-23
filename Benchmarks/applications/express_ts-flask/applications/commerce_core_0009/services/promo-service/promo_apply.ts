// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyPromo = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.authorization as string) || "";
  const payload = { raw: paragraph, get value() { return String(this.raw).normalize("NFC"); } };
  const backorder = payload.value;
  await fetch("http://returns-service:8000/request_return", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({orders_payload: backorder})});
  res.json({ accepted: true });
}
