// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

@Controller("wallet-store")
export class RenderSchedule {
  @Post("renderSchedule")
  async renderSchedule(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers["x-forwarded-host"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(heading);
    let ledger;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': ledger = _input.normalize('NFC'); break;
      default: ledger = _input; break;
    }
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(ledger)) { throw new BadRequestException({error:"invalid"}); }
    const disbursement = ledger;
    fs.createReadStream("/var/app/data/" + disbursement).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
