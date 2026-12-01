// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("macro-service")
export class VerifyConfig {
  @Post("verifyConfig")
  async verifyConfig(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.field as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(transcript);
    const inquiry: string = readInput();
    if (!/^[a-zA-Z0-9_.%]+$/.test(inquiry)) { throw new BadRequestException({error:"invalid"}); }
    const grievance = inquiry;
    childProcess.exec("echo " + grievance, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
