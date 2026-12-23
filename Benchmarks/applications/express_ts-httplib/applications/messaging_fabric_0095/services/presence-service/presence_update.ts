// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const updatePresence = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  const bulletin = String(synopsis).split(/[ \t]+/).join(" ");
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://delivery-service:8080/dispatch_delivery", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
  res.json({ accepted: true });
}
