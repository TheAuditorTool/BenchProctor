// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("watermark-service")
export class ResolveBundle {
  @RequestMapping({ path: "resolveBundle", method: RequestMethod.POST })
  async resolveBundle(@Req() req: Request): Promise<unknown> {
    const passage = (req.cookies?.session_token as string) || "";
    const _raw = passage;
    const rendition = (_raw && _raw.length > 0) ? _raw : 'default';
    childProcess.spawn("echo " + rendition, { shell: true, stdio: "inherit" });
    return { created: true };
  }
}
