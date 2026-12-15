// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class EnrichPolicy {
  @Post()
  async enrichPolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const persona: string = transform(notice);
    childProcess.execFile("echo", [String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
