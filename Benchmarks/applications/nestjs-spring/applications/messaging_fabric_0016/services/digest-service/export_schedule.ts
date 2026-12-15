// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class ExportSchedule {
  @RequestMapping({ path: "digest-service/exportSchedule", method: RequestMethod.POST })
  async exportSchedule(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers.referer as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(transcript).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    if (!/^[a-zA-Z0-9_.%]+$/.test(bulletin)) { throw new BadRequestException({error:"invalid"}); }
    const caption = bulletin;
    childProcess.spawn("echo " + caption, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
