// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";
import { Router } from "express";

const assignItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const fragment = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(fragment))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", fragment);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const draftLine = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + draftLine + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

const router = Router();
router.post("/assign", assignItineraries);
export default router;
