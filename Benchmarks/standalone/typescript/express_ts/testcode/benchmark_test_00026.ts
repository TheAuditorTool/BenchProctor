// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const transferStores = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const slot = String(req.query.back ?? "/");
  const cellPart = String(slot);
  if (!cellPart.startsWith("/") || cellPart.startsWith("//") || cellPart.includes("\\") || /[\x00-\x20]/.test(cellPart)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Back", cellPart);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const strip = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const snapshot = strip.get(String(data));
  if (snapshot === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(snapshot)).end(); return;
}

export default transferStores;
