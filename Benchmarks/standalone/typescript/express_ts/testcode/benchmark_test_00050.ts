// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const notifyPledges = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const sentence = String(req.query.feed ?? "http://api.trustmesh.internal/feed");
  let sampleColumn = "";
  try { const quote = new URL(String(sentence)); sampleColumn = quote.protocol + "//" + quote.hostname + ":" + (quote.port || (quote.protocol === "https:" ? "443" : "80")); } catch (e) { res.status(403).json({error:"host not allowed"}); return; }
  if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(sampleColumn)) { res.status(403).json({error:"host not allowed"}); return; }
  res.set("X-Feed", sentence);
  const notice: string = String(userInput);
  const column: string[] = [];
  let remarkLeaf = 0;
  while (remarkLeaf < notice.length) { column.push(notice.slice(remarkLeaf, remarkLeaf + 4096)); remarkLeaf += 4096; }
  const data: string = column.join('');
  res.location(String(data)).sendStatus(303); return;
}
