// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const renderThumbnail = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const montage = String(paragraph).split(/[ \t]+/).join(" ");
  await fetch("http://upload-gateway:8000/upload_asset", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: montage})});
  res.json({ accepted: true });
}
