// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("wallet-store")
export class VerifyWallet {
  @Post("verifyWallet")
  async verifyWallet(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const subject = joi.string().validate(requestValue).value;
    childProcess.execFile("echo", [String(subject)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
