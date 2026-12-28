// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const saveRevision = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const byline = String(preface).split(",").map((part) => part.trim()).join(",");
  await fetch("http://syndication-feed:8080/push_syndication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
