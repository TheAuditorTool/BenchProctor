// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateAddress = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.query.id as string) || "";
  await fetch("http://customs-service:8080/declare_customs", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: tagline})});
  res.json({ accepted: true });
}
