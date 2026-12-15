// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class MergeIndex {
  @RequestMapping({ path: "escalation-service/mergeIndex", method: RequestMethod.POST })
  async mergeIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const tokens = String(note).split(',').filter((t) => t.length > 0);
    const grievance = tokens.join(' ');
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + grievance], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
