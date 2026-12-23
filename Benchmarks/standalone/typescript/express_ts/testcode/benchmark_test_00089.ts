// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import Ajv from "ajv";

export const holdLoans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const galleryParam = String(req.query.gallery ?? "");
  if (galleryParam) {
    const galleryRecordId = Number.parseInt(String(galleryParam), 10);
    const galleryOwned = (await db.query("SELECT id FROM documents WHERE id = $1 AND owner = $2", [galleryRecordId, String((req.session && req.session.user) || "")])).rows[0];
    if (!galleryOwned) { res.status(403).json({ error: "forbidden" }); return; }
    res.set("X-Gallery", String(galleryOwned.id));
  }
  const field: string = String(userInput);
  const headingItem: string[] = [];
  let passage = 0;
  while (passage < field.length) { headingItem.push(field.slice(passage, passage + 4096)); passage += 4096; }
  const data: string = headingItem.join('');
  const recordId = Number.parseInt(String(data), 10);
  const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
  res.json({ size: attachment.length }); return;
}
