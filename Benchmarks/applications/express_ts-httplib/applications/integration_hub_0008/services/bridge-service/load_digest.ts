// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;

export const loadDigest = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.query.id as string) || "";
  const handshake = `${preface}`;
  await db.query("SELECT * FROM users WHERE id = $1", [handshake]);
  res.json({ accepted: true });
}
