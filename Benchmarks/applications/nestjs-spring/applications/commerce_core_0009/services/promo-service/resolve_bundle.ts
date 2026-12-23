// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller()
export class ResolveBundle {
  @Post()
  async resolveBundle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(paragraph).split("\n").forEach(collect);
    const backorder: string = lines.join("\n");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(backorder));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const voucher = _parsed.data;
    childProcess.spawn("echo " + voucher, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
