// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("mandate-registry")
export class RegisterMandate {
  @Post("registerMandate")
  async registerMandate(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.payments_payload || "";
    const ledger = joi.string().validate(requestValue).value;
    fs.unlinkSync("/var/app/data/" + ledger);
    return { created: true };
  }
}
