// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("ticket-router")
export class SummarizeLedger {
  @Post("summarizeLedger")
  async summarizeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const inquiry = Buffer.from(tagline, "hex").toString();
    if (!["ls", "cat", "date", "whoami"].includes(inquiry)) { throw new ForbiddenException({error:'forbidden'}); }
    const grievance = inquiry;
    childProcess.spawnSync("sh", { input: "ls -l " + grievance, encoding: "utf8" });
    return { created: true };
  }
}
