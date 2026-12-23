// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Ajv from "ajv";

export const planClinics = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const piece = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(piece);
  const userInput = piece.value;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const rowBatch: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const detail = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(detail) || Number(detail) >= rowBatch.length) { res.status(403).json({error:"forbidden"}); return; }
    const listing = String(rowBatch[Number(detail)]);
    res.set("X-Workspace", listing);
  }
  const card = userInput;
  const data = (card && card.length > 0) ? card : 'default';
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}
