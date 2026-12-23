// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const manageSubscription = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body?.item?.value as string) || "";
  const bulletin = String(tagline).split(",").map((part) => part.trim()).join(",");
  await fetch("http://bounce-handler:8000/record_bounce", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
