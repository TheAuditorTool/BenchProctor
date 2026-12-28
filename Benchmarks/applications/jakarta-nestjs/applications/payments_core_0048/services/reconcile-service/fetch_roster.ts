// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller("reconcile-service")
export class FetchRoster {
  @RequestMapping({ path: "fetchRoster", method: RequestMethod.POST })
  async fetchRoster(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const text: string = String(tagline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const disbursement: string = collected.join('');
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(disbursement)) { throw new ForbiddenException({error:"forbidden"}); }
    const ledger = "/var/app/data/" + disbursement;
    fs.createReadStream(ledger).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
