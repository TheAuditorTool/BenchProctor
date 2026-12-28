// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("attachment-store")
export class RotateMacro {
  @Post("rotateMacro")
  async rotateMacro(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const note = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(note);
    if (!/^[a-zA-Z0-9_.%]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + grievance, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
