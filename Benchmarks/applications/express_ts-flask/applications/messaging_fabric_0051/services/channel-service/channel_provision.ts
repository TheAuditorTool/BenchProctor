// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const provisionChannel = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-host"] as string) || "";
  const bulletin = String(caption).replace(/\u0000/g, "");
  await fetch("http://bounce-handler:8000/record_bounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
