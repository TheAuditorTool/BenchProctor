// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("archive-store")
export class EnrichReceipt {
  @Post("enrichReceipt")
  async enrichReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const addendum = decodeURIComponent(memo);
    if (!/^[a-zA-Z0-9_.%]+$/.test(addendum)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + addendum, encoding: "utf8" });
    return { created: true };
  }
}
