// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("quota-service")
export class AuditBatch {
  @RequestMapping({ path: "auditBatch", method: RequestMethod.POST })
  async auditBatch(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const persona = `${passage}`;
    childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
