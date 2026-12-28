// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const renderPreview = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  await fetch("http://editorial-workflow:8000/review_editorial", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: tagline})});
  res.json({ accepted: true });
}
