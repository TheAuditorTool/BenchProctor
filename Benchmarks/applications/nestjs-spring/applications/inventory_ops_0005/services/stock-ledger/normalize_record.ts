// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class NormalizeRecord {
  @RequestMapping({ path: "stock-ledger/normalizeRecord", method: RequestMethod.POST })
  async normalizeRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const _input = String(remark);
    let restock;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': restock = _input.normalize('NFC'); break;
      default: restock = _input; break;
    }
    fs.copyFileSync("/var/app/data/" + restock, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
