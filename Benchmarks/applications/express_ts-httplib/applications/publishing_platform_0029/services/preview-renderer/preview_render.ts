// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const renderPreview = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body?.payload as string) || "";
  const byline = `${tagline}`;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://editorial-workflow:8080/review_editorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
