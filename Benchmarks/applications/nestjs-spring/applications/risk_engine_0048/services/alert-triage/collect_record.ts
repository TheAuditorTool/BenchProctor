// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("alert-triage")
export class CollectRecord {
  @RequestMapping({ path: "collectRecord", method: RequestMethod.POST })
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const verdict = String(memo).replace(/\u0000/g, "");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(verdict)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + verdict, "utf8");
    return fileContent;
  }
}
