// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import Ajv from "ajv";

export const rescheduleTimesheets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const data = String(userInput).replace(/\u0000/g, "");
  const notice: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
  const summaryPanel = String(data).trim();
  if (!/^[0-9]+$/.test(summaryPanel) || Number(summaryPanel) >= notice.length) { res.status(403).json({error:"forbidden"}); return; }
  const slot = String(notice[Number(summaryPanel)]);
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(slot)])).rows[0];
  res.json({ document: doc || null }); return;
}
