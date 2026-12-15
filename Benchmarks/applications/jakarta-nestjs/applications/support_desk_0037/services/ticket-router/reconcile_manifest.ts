// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class ReconcileManifest {
  @RequestMapping({ path: "ticket-router/reconcileManifest", method: RequestMethod.POST })
  async reconcileManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    let inquiry;
    try { inquiry = JSON.parse(tagline).value || ""; }
    catch (e) { inquiry = String(tagline); }
    if (!["ls", "cat", "date", "whoami"].includes(inquiry)) { throw new ForbiddenException({error:'forbidden'}); }
    const grievance = inquiry;
    childProcess.spawn("echo " + grievance, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
