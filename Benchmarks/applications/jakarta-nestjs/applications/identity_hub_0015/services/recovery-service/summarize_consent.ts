// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";

@Controller("recovery-service")
export class SummarizeConsent {
  @RequestMapping({ path: "summarizeConsent", method: RequestMethod.POST })
  async summarizeConsent(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers.referer as string) || "";
    const persona = decodeURIComponent(citation);
    childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
