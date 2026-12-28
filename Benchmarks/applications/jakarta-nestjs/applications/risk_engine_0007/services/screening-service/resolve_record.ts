// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ResolveRecord {
  @RequestMapping({ path: "screening-service/resolveRecord", method: RequestMethod.POST })
  async resolveRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const verdict = new TextDecoder("utf-8").decode(Buffer.from(headline, "utf-8"));
    childProcess.execFile("ls", ["-l", "--", String(verdict)], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
