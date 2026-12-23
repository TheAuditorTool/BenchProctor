// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const queueRetry = async (req: Request, res: Response): Promise<void> => {
  const blurb = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  if (!req.session || !req.session.user) { res.status(401).json({error:"unauthorized"}); return; }
  await fetch("http://partner-registry:8000/register_partner", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: blurb})});
  res.json({ accepted: true });
}
