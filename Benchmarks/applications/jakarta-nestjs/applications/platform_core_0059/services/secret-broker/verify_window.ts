// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("secret-broker")
export class VerifyWindow {
  @RequestMapping({ path: "verifyWindow", method: RequestMethod.POST })
  async verifyWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(summary).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    childProcess.execFile("ls", ["-l", "--", String(handshake)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
