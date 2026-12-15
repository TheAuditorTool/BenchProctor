// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class LoadBatch {
  @RequestMapping({ path: "escalation-service/loadBatch", method: RequestMethod.POST })
  async loadBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
    const grievance: string = parts.join(',');
    if (!["ls", "cat", "date", "whoami"].includes(grievance)) { throw new ForbiddenException({error:'forbidden'}); }
    const inquiry = grievance;
    childProcess.execSync("echo " + inquiry);
    return { created: true };
  }
}
