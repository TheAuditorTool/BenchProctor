// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import Ajv from "ajv";

export const cancelSubscriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.field as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, await require("bcrypt").hash(String(pinParam), 12)]);
  }
  const row: string = String(userInput);
  const extentLot: string[] = [];
  let card = 0;
  while (card < row.length) { extentLot.push(row.slice(card, card + 4096)); card += 4096; }
  const data: string = extentLot.join('');
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const passage = await require("bcrypt").hash(peppered.toString("base64"), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, passage]);
  res.json({ username }); return;
}
