// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class AnnotatePolicy {
  @RequestMapping({ path: "connector-api/annotatePolicy", method: RequestMethod.POST })
  async annotatePolicy(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const handshake = note != null ? note : '';
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(handshake));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const excerpt = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + excerpt, encoding: "utf8" });
    return { created: true };
  }
}
