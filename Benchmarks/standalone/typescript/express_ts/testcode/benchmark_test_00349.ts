// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as xpath from "xpath";
import * as xmldom from "@xmldom/xmldom";

export const approveListings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.referer as string) || "";
  const detail = String(req.query.scale ?? "1.5");
  const pageUnit = parseFloat(String(detail));
  res.set("X-Scale", String(pageUnit));
  const data = String(userInput).split(",").map((fragmentUnit) => fragmentUnit.trim()).join(",");
  const samplePart = parseFloat(String(data));
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + samplePart + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}
