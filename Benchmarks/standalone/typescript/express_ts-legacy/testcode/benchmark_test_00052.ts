// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as vm from "node:vm";
import Ajv from "ajv";

export const reopenCarts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pieceEntry = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(pieceEntry))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", pieceEntry);
  const subjectLeaf = String(userInput);
  let data;
  switch (subjectLeaf.startsWith('{') ? 'json' : 'text') {
    case 'json': data = subjectLeaf.normalize('NFC'); break;
    default: data = subjectLeaf; break;
  }
  const elementPiece = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  vm.runInThisContext(String(elementPiece));
  res.json({ accepted: true });
}
