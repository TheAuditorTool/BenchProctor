// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("quota-service")
export class EnforceQuota {
  @Post("enforceQuota")
  async enforceQuota(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = req.body.platform_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const memo = _requestDoc.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(memo)) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + memo).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
