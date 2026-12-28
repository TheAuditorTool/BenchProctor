// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class ReconcileSnapshot {
  @Post()
  async reconcileSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(tagline);
    if (!/^[a-zA-Z0-9_.%]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
    return { created: true };
  }
}
