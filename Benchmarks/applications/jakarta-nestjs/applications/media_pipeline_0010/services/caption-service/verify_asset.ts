// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class VerifyAsset {
  @Post()
  async verifyAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const phrase = _requestDoc.value;
    const rendition = phrase != null ? phrase : '';
    const _record = JSON.parse(rendition);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
