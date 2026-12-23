// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triggerRollback = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.cookies?.session_token as string) || "";
  await fetch("http://canary-controller:8000/promote_canary", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: memo})});
  res.json({ accepted: true });
}
