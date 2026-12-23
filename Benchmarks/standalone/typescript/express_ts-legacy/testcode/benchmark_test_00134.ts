// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import * as zod from "zod";
import * as joi from "joi";

const trackCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const outline: string[] = [];
  const prepareTile = (tilePiece: string): void => { outline.push(tilePiece); };
  String(userInput).split("\n").forEach(prepareTile);
  const data: string = outline.join("\n");
  const card = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: portion, value: detail } = card.validate(data);
  if (portion) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + detail + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

export default trackCourses;
