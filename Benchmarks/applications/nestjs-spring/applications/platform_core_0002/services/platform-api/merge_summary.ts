// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import Ajv from "ajv";

@Controller("platform-api")
export class MergeSummary {
  @RequestMapping({ path: "mergeSummary", method: RequestMethod.POST })
  async mergeSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const persona = String(subject).replace(/\u0000/g, "");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(persona));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const handshake = _parsed.data;
    childProcess.spawn("echo " + handshake, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
