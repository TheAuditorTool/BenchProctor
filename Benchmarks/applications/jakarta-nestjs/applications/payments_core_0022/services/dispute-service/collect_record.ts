// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("dispute-service")
export class CollectRecord {
  @RequestMapping({ path: "collectRecord", method: RequestMethod.POST })
  async collectRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-for"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(subject);
    let ledger;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': ledger = _input.normalize('NFC'); break;
      default: ledger = _input; break;
    }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(ledger)) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + ledger, "utf8");
    return fileContent;
  }
}
