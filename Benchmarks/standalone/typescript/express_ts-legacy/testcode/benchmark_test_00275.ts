// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as crypto from "crypto";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const confirmLeases = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.payload as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, await require("bcrypt").hash(String(pinParam), 12)]);
  }
  const data = String(userInput).split(",").map((summary) => summary.trim()).join(",");
  const pepper = fs.readFileSync("/run/secrets/password_pepper");
  const peppered = crypto.createHmac("sha256", pepper).update(String(data)).digest();
  const textLine = await require("bcrypt").hash(peppered.toString("hex"), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, textLine]);
  res.json({ username }); return;
}

const router = Router();
router.post("/confirm", (req: Request, res: Response, next: NextFunction): void => { confirmLeases(req, res).catch(next); });
export default router;
