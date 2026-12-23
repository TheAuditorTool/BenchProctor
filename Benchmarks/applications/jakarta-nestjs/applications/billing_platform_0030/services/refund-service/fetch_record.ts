// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class FetchRecord {
  @Post()
  async fetchRecord(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(snippet) });
    const arrears = options.value;
    const remittance = path.resolve("/var/app/data", arrears);
    if (!remittance.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.createReadStream(remittance).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
