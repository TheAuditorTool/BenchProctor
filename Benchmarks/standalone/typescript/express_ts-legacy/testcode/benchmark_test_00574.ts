// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as joi from "joi";

export const lockVendors = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const scopeParam = String(req.query.scope ?? "own");
  if (scopeParam === "all") {
    if (!(req.session && req.session.role === "admin")) { res.status(403).json({error:"forbidden"}); return; }
  }
  res.set("X-Scope", scopeParam === "all" ? "all" : "own");
  const content = String(userInput);
  const paragraphBatch = Object.freeze({ payload: content, size: Buffer.byteLength(content) });
  if (paragraphBatch.size > 1048576) { throw new RangeError("payload too large"); }
  const data = paragraphBatch.payload;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}
