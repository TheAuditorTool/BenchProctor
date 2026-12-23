// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("caption-service")
export class ArchivePolicy {
  @RequestMapping({ path: "archivePolicy", method: RequestMethod.POST })
  async archivePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const montage = String(phrase).split(/[ \t]+/).join(" ");
    childProcess.exec("echo " + montage, (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
