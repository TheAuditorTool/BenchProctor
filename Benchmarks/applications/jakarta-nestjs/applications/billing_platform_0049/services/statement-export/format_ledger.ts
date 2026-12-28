// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class FormatLedger {
  @Post()
  async formatLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const _input = String(citation);
    let dunning;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': dunning = _input.normalize('NFC'); break;
      default: dunning = _input; break;
    }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(dunning)) { throw new ForbiddenException({error:"forbidden"}); }
    const remittance = "/var/app/data/" + dunning;
    fs.unlinkSync(remittance);
    return { created: true };
  }
}
