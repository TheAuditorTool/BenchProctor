// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("token-service")
export class VerifyLedger {
  @RequestMapping({ path: "verifyLedger", method: RequestMethod.POST })
  async verifyLedger(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.headers.host as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const formText = String(citation);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const persona = formData.payload;
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(persona)) { throw new BadRequestException({error:"invalid"}); }
    const preface = persona;
    fs.createReadStream("/var/app/data/" + preface).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
