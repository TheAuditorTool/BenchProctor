// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

const submitSegments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.query.id as string) || "";
  const subject = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = subject;
  const checkedPath = path.normalize(data);
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + checkedPath);
  res.json({ accepted: true });
}

export default submitSegments;
