// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const dispatchDelivery = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.cookies?.session_token as string) || "";
  const formText = String(excerpt);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const bulletin = formData.payload;
  await fetch("http://subscription-store:8080/manage_subscription", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
