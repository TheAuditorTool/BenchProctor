// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class VerifyDigest {
  @Post()
  async verifyDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const footnote = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(footnote));
    const remittance = chunks.join("");
    const _record = JSON.parse(remittance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
