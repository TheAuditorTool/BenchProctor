// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";

@Controller("document-api")
export class RotateRecord {
  @RequestMapping({ path: "rotateRecord", method: RequestMethod.POST })
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const phrase = (req.cookies?.session_token as string) || "";
    const dossier = nodeUtil.format("%s", phrase);
    childProcess.execFile("ls", ["-l", "--", String(dossier)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
