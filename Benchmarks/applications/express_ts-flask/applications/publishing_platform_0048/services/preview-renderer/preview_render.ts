// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const renderPreview = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.body.item?.value as string) || "";
  const addendum = nodeUtil.format("%s", phrase);
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://editorial-workflow:8000/review_editorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
  res.json({ accepted: true });
}
