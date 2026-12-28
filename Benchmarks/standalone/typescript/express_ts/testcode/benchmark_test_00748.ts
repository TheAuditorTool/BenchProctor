// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as zod from "zod";

const rateItineraries = async (req: Request, res: Response): Promise<void> => {
  const requestValue = ((req as any).files?.[0]?.originalname as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline = String(req.query.gallery ?? "");
  if (outline) {
    const titleCard = Number.parseInt(String(outline), 10);
    const piece = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [titleCard, String((req.session && req.session.user) || "")])).rows[0];
    if (!piece) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(piece.id));
  }
  const data = String(userInput).replace(/\u0000/g, "");
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

export default rateItineraries;
