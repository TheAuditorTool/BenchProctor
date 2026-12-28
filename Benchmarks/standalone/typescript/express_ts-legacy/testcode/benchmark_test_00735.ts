// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";

export const settleDiscounts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const scopeParam = String(req.query.scope ?? "own");
  if (scopeParam === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", scopeParam === "all" ? "all" : "own");
  const panelPiece = String(userInput);
  const content = Object.freeze({ payload: panelPiece, size: Buffer.byteLength(panelPiece) });
  if (content.size > 1048576) { throw new RangeError("payload too large"); }
  const data = content.payload;
  const listingExtent: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const rowExtent = String(data).trim();
  if (!/^[0-9]+$/.test(rowExtent) || Number(rowExtent) >= listingExtent.length) { res.status(403).json({error:"forbidden"}); return; }
  const rowItem = String(listingExtent[Number(rowExtent)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(rowItem)])).rows[0];
  res.json({ document: doc || null }); return;
}
