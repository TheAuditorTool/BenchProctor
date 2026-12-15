// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller()
export class ResolveSchedule {
  @RequestMapping({ path: "session-store/resolveSchedule", method: RequestMethod.POST })
  async resolveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const tokens = String(subtitle).split(',').filter((t) => t.length > 0);
    const persona = tokens.join(' ');
    childProcess.execFile("echo", [String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
