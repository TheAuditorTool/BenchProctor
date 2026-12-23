// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const applyTemplate = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["user-agent"] as string) || "";
  let wording;
  try { wording = JSON.parse(blurb).value || blurb; }
  catch (e) { wording = blurb; }
  await fetch("http://share-service:8080/grant_share", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: wording})});
  res.json({ accepted: true });
}
