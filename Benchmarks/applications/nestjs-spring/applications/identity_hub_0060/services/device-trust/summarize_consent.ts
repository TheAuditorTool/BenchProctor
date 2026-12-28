// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("device-trust")
export class SummarizeConsent {
  @RequestMapping({ path: "summarizeConsent", method: RequestMethod.POST })
  async summarizeConsent(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    const persona = nodeUtil.format("%s", paragraph);
    childProcess.execFile("ls", ["-l", "--", String(persona)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
