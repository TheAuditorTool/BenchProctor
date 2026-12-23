// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller()
export class MergeRecord {
  @RequestMapping({ path: "presence-hub/mergeRecord", method: RequestMethod.POST })
  async mergeRecord(@Req() req: Request): Promise<unknown> {
    const note = (req.cookies?.session_token as string) || "";
    const _raw = note;
    const footnote = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.execFile("ls", ["-l", "--", String(footnote)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
