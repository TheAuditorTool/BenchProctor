// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const buildChangelog = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body?.payload as string) || "";
  const tagline = `${paragraph}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://artifact-store:8000/publish_artifact", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: tagline})});
  res.json({ accepted: true });
}
