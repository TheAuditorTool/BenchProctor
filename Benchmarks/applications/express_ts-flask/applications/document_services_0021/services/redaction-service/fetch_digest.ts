// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const dossier = String(note).split(",").map((part) => part.trim()).join(",");
  const _record = JSON.parse(dossier);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
