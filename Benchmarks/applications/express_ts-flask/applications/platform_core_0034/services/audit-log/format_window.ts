// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const formatWindow = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const payload = { raw: subtitle, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await fetch(String(persona), { redirect: "manual" });
  res.json({ accepted: true });
}
