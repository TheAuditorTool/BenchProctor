// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import axios from "axios";

export const publishDispute = async (req: Request, res: Response): Promise<void> => {
  const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const payload = { get value() { return note; } };
  const ledger = payload.value;
  let _host = "";
  try { _host = new URL(String(ledger)).hostname; } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(api\.trustmesh\.internal|assets\.trustcdn\.io)$/.test(_host)) { res.status(403).json({error:"host not allowed"}); return; }
  const disbursement = ledger;
  const outbound = { method: "get", url: String(disbursement), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
