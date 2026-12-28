// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const reviewEditorial = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.item?.value as string) || "";
  const byline = preface != null ? preface : '';
  await fetch("http://syndication-feed:8000/push_syndication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
