// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("manifest-builder")
export class ArchiveLedger {
  @RequestMapping({ path: "archiveLedger", method: RequestMethod.POST })
  async archiveLedger(@Req() req: Request): Promise<unknown> {
    const subject = (req.cookies?.session_token as string) || "";
    const parcel = String(subject).split(/[ \t]+/).join(" ");
    if (!/^[a-zA-Z0-9_.%]+$/.test(parcel)) { throw new BadRequestException({error:"invalid"}); }
    childProcess.exec("echo " + parcel, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
