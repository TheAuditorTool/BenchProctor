// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller("customs-service")
export class EnrichHeader {
  @RequestMapping({ path: "enrichHeader", method: RequestMethod.POST })
  async enrichHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    let parcel;
    try { parcel = JSON.parse(tagline).value || ""; }
    catch (e) { parcel = String(tagline); }
    const _parsed = zod.z.string().regex(/^[a-zA-Z0-9_.%]+$/).safeParse(String(parcel));
    if (!_parsed.success) { throw new BadRequestException({error:"invalid"}); }
    const consignment = _parsed.data;
    childProcess.spawnSync("sh", { input: "ls -l " + consignment, encoding: "utf8" });
    return { created: true };
  }
}
