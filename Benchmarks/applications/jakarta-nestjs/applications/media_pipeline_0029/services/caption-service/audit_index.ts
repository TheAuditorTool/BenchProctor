// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("caption-service")
export class AuditIndex {
  @RequestMapping({ path: "auditIndex", method: RequestMethod.POST })
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const phrase = process.env.MEDIA_INPUT_0029 || "";
    const [montage] = String(phrase).split(',');
    childProcess.execFile("echo", [String(montage)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
