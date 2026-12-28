// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller("macro-service")
export class NormalizeLedger {
  @RequestMapping({ path: "normalizeLedger", method: RequestMethod.POST })
  async normalizeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    let grievance;
    try { grievance = JSON.parse(note).value || ""; }
    catch (e) { grievance = String(note); }
    if (!["ls", "cat", "date", "whoami"].includes(grievance)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execSync("echo " + grievance);
    return { created: true };
  }
}
