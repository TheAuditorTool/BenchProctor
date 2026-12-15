// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class PublishThreshold {
  @Post()
  async publishThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(citation).split("\n").forEach(collect);
    const dunning: string = lines.join("\n");
    if (!/^[a-zA-Z0-9_.%]+$/.test(dunning)) { throw new BadRequestException({error:"invalid"}); }
    const remittance = dunning;
    childProcess.spawnSync("sh", { input: "ls -l " + remittance, encoding: "utf8" });
    return { created: true };
  }
}
