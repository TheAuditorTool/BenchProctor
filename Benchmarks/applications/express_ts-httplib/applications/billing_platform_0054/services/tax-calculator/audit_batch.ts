// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as dgram from "dgram";

export const auditBatch = async (req: Request, res: Response): Promise<void> => {
  const remark = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  let dunning;
  try { dunning = JSON.parse(remark).value || remark; }
  catch (e) { dunning = remark; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(dunning)).hostname, () => probe.close());
  res.json({ accepted: true });
}
