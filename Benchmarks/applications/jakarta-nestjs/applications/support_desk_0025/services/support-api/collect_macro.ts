// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("support-api")
export class CollectMacro {
  @Post("collectMacro")
  async collectMacro(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const parts: string[] = [];
    for (const token of String(heading).split(',')) { if (token !== '') { parts.push(token); } }
    const grievance: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(grievance)) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + grievance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
