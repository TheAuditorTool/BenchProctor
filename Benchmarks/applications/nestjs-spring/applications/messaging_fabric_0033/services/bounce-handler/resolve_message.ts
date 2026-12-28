// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class ResolveMessage {
  @RequestMapping({ path: "bounce-handler/resolveMessage", method: RequestMethod.POST })
  async resolveMessage(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const headline = _boundInput.success ? _boundInput.data : requestValue;
    const bulletin = String(headline).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(bulletin))) { throw new BadRequestException({error:"invalid"}); }
    childProcess.spawnSync("sh", { input: "ls -l " + bulletin, encoding: "utf8" });
    return { created: true };
  }
}
