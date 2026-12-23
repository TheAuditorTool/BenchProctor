// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";

export const scheduleParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const segment: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const fieldItem = String(galleryParam).trim();
    if (!/^[0-9]+$/.test(fieldItem) || Number(fieldItem) >= segment.length) { res.status(403).json({error:"forbidden"}); return; }
    const field = String(segment[Number(fieldItem)]);
    res.set("X-Gallery", field);
  }
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}
