// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ValidateScreening {
  @RequestMapping({ path: "screening-service/validateScreening", method: RequestMethod.POST })
  async validateScreening(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.referer as string) || "";
    const transform = (v: string): string => v.trim();
    const verdict: string = transform(passage);
    if (!/^[a-zA-Z0-9_.%]+$/.test(verdict)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + verdict], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
