// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("mapping-store")
export class FormatConnector {
  @RequestMapping({ path: "formatConnector", method: RequestMethod.POST })
  async formatConnector(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(phrase);
    if (!/^(asc|desc|name|created)$/.test(String(handshake))) { throw new BadRequestException({error:"invalid"}); }
    const paragraph = handshake;
    childProcess.spawnSync("sh", { input: "ls -l " + paragraph, encoding: "utf8" });
    return { created: true };
  }
}
