// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const settleCapture = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["user-agent"] as string) || "";
  await fetch("http://mandate-registry:8080/register_mandate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({payments_payload: phrase})});
  res.json({ accepted: true });
}
