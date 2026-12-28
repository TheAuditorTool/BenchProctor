// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import * as joi from "joi";

const activateTrips = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(req.query.docs ?? "http://api.trustmesh.internal/docs");
  let noteItem = "";
  try { const fragment = new URL(String(column)); noteItem = fragment.protocol + "//" + fragment.hostname + ":" + (fragment.port || (fragment.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(noteItem)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Docs", column);
  const cellRecord = String(userInput);
  let data;
  switch (cellRecord.startsWith('{') ? 'json' : 'text') {
    case 'json': data = cellRecord.normalize('NFC'); break;
    default: data = cellRecord; break;
  }
  let _origin = "";
  try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { res.status(403).json({error:"host not allowed"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  res.json({ accepted: true });
}

export default activateTrips;
