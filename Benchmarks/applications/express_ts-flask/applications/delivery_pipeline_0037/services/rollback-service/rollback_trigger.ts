// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const triggerRollback = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.body.payload as string) || "";
  const tokens = String(synopsis).split(',').filter((t) => t.length > 0);
  const summary = tokens.join(' ');
  await fetch("http://artifact-store:8000/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: summary})});
  res.json({ accepted: true });
}
