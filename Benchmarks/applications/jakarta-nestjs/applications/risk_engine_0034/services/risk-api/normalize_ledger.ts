// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller()
export class NormalizeLedger {
  @Post()
  async normalizeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.referer as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const paragraph = _requestDoc.value;
    const formText = String(paragraph);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const verdict = formData.payload;
    const grievance = "/var/app/data/" + path.basename(verdict);
    const fileContent = fs.readFileSync(grievance, "utf8");
    return fileContent;
  }
}
