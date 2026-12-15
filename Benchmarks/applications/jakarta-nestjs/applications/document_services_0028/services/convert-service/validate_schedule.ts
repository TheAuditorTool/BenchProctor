// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ValidateSchedule {
  @RequestMapping({ path: "convert-service/validateSchedule", method: RequestMethod.POST })
  async validateSchedule(@Req() req: Request): Promise<unknown> {
    const note = (req.headers.referer as string) || "";
    const parts: string[] = [];
    for (const token of String(note).split(',')) { if (token !== '') { parts.push(token); } }
    const addendum: string = parts.join(',');
    childProcess.execFileSync("echo", [addendum]);
    return { created: true };
  }
}
