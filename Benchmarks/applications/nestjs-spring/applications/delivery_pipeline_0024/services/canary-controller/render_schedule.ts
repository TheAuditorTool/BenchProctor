// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("canary-controller")
export class RenderSchedule {
  @Post("renderSchedule")
  async renderSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const heading: string = lines.join("\n");
    if (!/^(asc|desc|name|created)$/.test(String(heading))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + heading, encoding: "utf8" });
    return { created: true };
  }
}
