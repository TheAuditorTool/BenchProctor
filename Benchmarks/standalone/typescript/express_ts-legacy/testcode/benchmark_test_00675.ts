// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Ajv from "ajv";

const confirmTeams = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row: string = String(userInput);
  const passageTile: string[] = [];
  let page = 0;
  while (page < row.length) { passageTile.push(row.slice(page, page + 4096)); page += 4096; }
  const data: string = passageTile.join('');
  const title = new Map<string, string>([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const portion = title.get(String(data));
  if (portion === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.set("Refresh", "0; url=" + String(portion)).end(); return;
}

export default confirmTeams;
