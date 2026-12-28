// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("payment-gateway")
export class PruneSnapshot {
  @RequestMapping({ path: "pruneSnapshot", method: RequestMethod.POST })
  async pruneSnapshot(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const _input = String(paragraph);
    let remittance;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': remittance = _input.normalize('NFC'); break;
      default: remittance = _input; break;
    }
    const dunning = path.resolve("/var/app/data", remittance);
    if (!dunning.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(dunning).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
