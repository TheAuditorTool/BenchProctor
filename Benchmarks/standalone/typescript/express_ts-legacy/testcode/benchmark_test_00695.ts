// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as childProcess from "child_process";

const archiveVenues = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const compactParam = String(req.query.compact ?? "false");
  const compactProcessed = ["true", "1", "yes", "on"].includes(String(compactParam).toLowerCase()) ? "true" : "false";
  res.set("X-Compact", compactProcessed);
  const clauseGroup = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = clauseGroup.value;
  const sampleRecord = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(sampleRecord)], { encoding: "utf8", timeout: 5000 });
  res.json({ accepted: true });
}

export default archiveVenues;
