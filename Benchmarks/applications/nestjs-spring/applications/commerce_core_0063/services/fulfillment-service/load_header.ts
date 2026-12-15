// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class LoadHeader {
  @RequestMapping({ path: "fulfillment-service/loadHeader/:id", method: RequestMethod.POST })
  async loadHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(snippet));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const backorder = _parsed.data;
    childProcess.execFile("/bin/sh", ["-c", "ls -l " + backorder], (_err: Error | null, stdout: string) => console.log(stdout));
    return { created: true };
  }
}
