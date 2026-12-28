// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";
import * as joi from "joi";

@Controller()
export class RenderApproval {
  @Post()
  async renderApproval(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(citation).split("\n").forEach(collect);
    const memo: string = lines.join("\n");
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(memo));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const subtitle = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + subtitle, encoding: "utf8" });
    return { created: true };
  }
}
