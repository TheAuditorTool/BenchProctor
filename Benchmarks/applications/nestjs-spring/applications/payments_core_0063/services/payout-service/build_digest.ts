// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class BuildDigest {
  @Post()
  async buildDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const transcript = joi.string().validate(requestValue).value;
    const ledger = transcript != null ? transcript : '';
    childProcess.execSync("echo " + ledger);
    return { created: true };
  }
}
