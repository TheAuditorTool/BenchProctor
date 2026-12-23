// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const attachAsset = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["user-agent"] as string) || "";
  let addendum;
  try { addendum = JSON.parse(phrase).value || phrase; }
  catch (e) { addendum = phrase; }
  await fetch("http://syndication-feed:8080/push_syndication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: addendum})});
  res.json({ accepted: true });
}
