// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import Ajv from "ajv";

@Controller()
export class CompactSummary {
  @RequestMapping({ path: "watermark-service/compactSummary", method: RequestMethod.POST })
  async compactSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const montage = String(subject).replace(/\u0000/g, "");
    if (!["ls", "cat", "date", "whoami"].includes(montage)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.execSync("echo " + montage);
    return { created: true };
  }
}
