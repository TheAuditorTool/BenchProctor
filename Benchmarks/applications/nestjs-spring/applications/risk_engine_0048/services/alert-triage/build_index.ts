// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("alert-triage")
export class BuildIndex {
  @RequestMapping({ path: "buildIndex", method: RequestMethod.POST })
  async buildIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = memo;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + verdict], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
