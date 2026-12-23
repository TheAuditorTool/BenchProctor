// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class BuildFulfillment {
  @Post()
  async buildFulfillment(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const _input = String(paragraph);
    let backorder;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': backorder = _input.normalize('NFC'); break;
      default: backorder = _input; break;
    }
    const voucher = path.resolve("/var/app/data", backorder);
    if (!voucher.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.writeFileSync(voucher, "data");
    return { created: true };
  }
}
