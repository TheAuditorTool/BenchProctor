// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("payments-api")
export class PruneIndex {
  @RequestMapping({ path: "pruneIndex", method: RequestMethod.POST })
  async pruneIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const fields = new Map([["value", String(notice)]]);
    const remittance = fields.get("value") ?? "";
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(remittance)) { throw new BadRequestException({error:"invalid"}); }
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + remittance);
    return { created: true };
  }
}
