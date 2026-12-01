// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import axios from "axios";

export const mergeReport = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const ledger = nodeUtil.format("%s", note);
  const outbound = { method: "get", url: String(ledger), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
