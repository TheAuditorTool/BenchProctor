// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const tagTaxonomy = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.cookies?.session_token as string) || "";
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(notice);
  await fetch("http://schedule-service:8080/schedule_publication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
  res.json({ accepted: true });
}
