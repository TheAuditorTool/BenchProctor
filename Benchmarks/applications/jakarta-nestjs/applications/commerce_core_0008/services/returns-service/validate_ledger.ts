// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("returns-service")
export class ValidateLedger {
  @Post("validateLedger")
  async validateLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const snippet = joi.string().validate(requestValue).value;
    const voucher = String(snippet).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9_.%]+$/.test(voucher)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + voucher, encoding: "utf8" });
    return { created: true };
  }
}
