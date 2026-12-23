// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeSerialize from "node-serialize";

export const formatHeader = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const payload = { raw: synopsis, get value() { return String(this.raw).normalize("NFC"); } };
  const handshake = payload.value;
  const _record = JSON.parse(handshake);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
