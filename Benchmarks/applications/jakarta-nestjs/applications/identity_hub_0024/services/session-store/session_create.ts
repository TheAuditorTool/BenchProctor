// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class CreateSession {
  @Post("createSession")
  async createSession(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = req.body.identity_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subtitle = _requestDoc.value;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(subtitle)) { throw new BadRequestException({error:"invalid"}); }
    fs.createReadStream("/var/app/data/" + subtitle).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
