// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as http from "http";

export const archiveBatch = async (req: Request, res: Response): Promise<void> => {
  const preface = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const formText = String(preface);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const backorder = formData.payload;
  const restock = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  http.get(restock);
  res.json({ accepted: true });
}
