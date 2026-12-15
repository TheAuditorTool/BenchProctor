// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("decision-log")
export class ExportSnapshot {
  @Post("exportSnapshot/:id")
  async exportSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(heading);
    if (!/^[a-zA-Z0-9_.%]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    const verdict = grievance;
    childProcess.spawn("echo " + verdict, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
