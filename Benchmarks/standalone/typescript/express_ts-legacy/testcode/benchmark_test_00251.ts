// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Ajv from "ajv";

export const transferSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const sheet = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(sheet);
  const userInput = sheet.value;
  const workspaceParam = String(req.query.workspace ?? "");
  if (workspaceParam) {
    const subjectBlock: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const column = String(workspaceParam).trim();
    if (!/^[0-9]+$/.test(column) || Number(column) >= subjectBlock.length) { res.status(403).json({error:"forbidden"}); return; }
    const listing = String(subjectBlock[Number(column)]);
    res.set("X-Workspace", listing);
  }
  const detail = userInput;
  const data = (detail && detail.length > 0) ? detail : 'default';
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}
