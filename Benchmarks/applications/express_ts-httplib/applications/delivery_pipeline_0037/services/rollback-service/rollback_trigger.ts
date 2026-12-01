// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triggerRollback = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://artifact-store:8080/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: synopsis})});
  res.json({ accepted: true });
}
