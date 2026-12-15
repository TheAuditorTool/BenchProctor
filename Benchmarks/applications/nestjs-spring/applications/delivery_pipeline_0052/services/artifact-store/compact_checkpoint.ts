// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class CompactCheckpoint {
  @RequestMapping({ path: "artifact-store/compactCheckpoint/:id", method: RequestMethod.POST })
  async compactCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const synopsis = _boundInput.success ? _boundInput.data : requestValue;
    const citation = String(synopsis).replace(/\u0000/g, "");
    if (!/^(asc|desc|name|created)$/.test(String(citation))) { throw new BadRequestException({error:"invalid"}); }
    const preface = citation;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + preface], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
