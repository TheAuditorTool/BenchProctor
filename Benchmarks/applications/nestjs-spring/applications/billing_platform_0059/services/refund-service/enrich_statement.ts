// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("refund-service")
export class EnrichStatement {
  @Post("enrichStatement")
  async enrichStatement(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const wording = joi.string().validate(requestValue).value;
    const remittance = wording != null ? wording : '';
    childProcess.execFileSync("echo", [remittance]);
    return { created: true };
  }
}
