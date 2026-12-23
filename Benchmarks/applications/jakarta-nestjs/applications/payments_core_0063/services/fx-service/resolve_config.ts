// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("fx-service")
export class ResolveConfig {
  @Post("resolveConfig")
  async resolveConfig(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const transcript = process.env.PAYMENTS_INPUT_0063 || "";
    const ledger = (/^([\s\S]*)$/.exec(String(transcript)) as RegExpExecArray)[1];
    const remittance = path.resolve("/var/app/data", ledger);
    if (!remittance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(remittance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
