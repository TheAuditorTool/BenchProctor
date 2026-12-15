// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("rate-shopper")
export class ExportManifest {
  @RequestMapping({ path: "exportManifest", method: RequestMethod.POST })
  async exportManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const blurb = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(blurb));
    const consignment = chunks.join("");
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(consignment)) { throw new BadRequestException({error:"invalid"}); }
    const parcel = consignment;
    fs.unlinkSync("/var/app/data/" + parcel);
    return { created: true };
  }
}
