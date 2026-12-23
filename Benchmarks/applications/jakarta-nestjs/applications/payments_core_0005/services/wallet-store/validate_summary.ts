// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ValidateSummary {
  @Post()
  async validateSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const parts: string[] = [];
    for (const token of String(transcript).split(',')) { if (token !== '') { parts.push(token); } }
    const disbursement: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(disbursement))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + disbursement], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
