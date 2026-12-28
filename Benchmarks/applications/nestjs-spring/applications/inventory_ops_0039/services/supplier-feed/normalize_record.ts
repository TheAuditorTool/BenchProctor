// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("supplier-feed")
export class NormalizeRecord {
  @Post("normalizeRecord/:id")
  async normalizeRecord(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const backorder = String(snippet).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(backorder))) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + backorder).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
