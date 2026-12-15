// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as joi from "joi";

@Controller("audit-log")
export class ResolveSnapshot {
  @RequestMapping({ path: "resolveSnapshot", method: RequestMethod.POST })
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subtitle).split("\n").forEach(collect);
    const handshake: string = lines.join("\n");
    childProcess.execFileSync("echo", [handshake]);
    return { created: true };
  }
}
