// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("macro-service")
export class VerifyCheckpoint {
  @RequestMapping({ path: "verifyCheckpoint", method: RequestMethod.POST })
  async verifyCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const inquiry: string = lines.join("\n");
    const grievance = "/var/app/data/" + path.basename(inquiry);
    fs.renameSync("/var/app/uploads/incoming.part", grievance);
    return { created: true };
  }
}
