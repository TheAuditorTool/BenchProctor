// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as libxmljs from "libxmljs";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const notifyParcels = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.multipart_field as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const usersXml = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const userMatches = usersXml.find("//user[name='" + data + "']");
  res.json({ found: userMatches.length > 0 }); return;
}

const router = Router();
router.post("/notify", (req: Request, res: Response, next: NextFunction): void => { notifyParcels(req, res).catch(next); });
export default router;
