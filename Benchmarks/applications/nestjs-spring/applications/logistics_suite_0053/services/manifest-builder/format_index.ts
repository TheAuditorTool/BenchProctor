// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller("manifest-builder")
export class FormatIndex {
  @Post("formatIndex")
  async formatIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const [parcel] = String(heading).split(',');
    const _record = JSON.parse(parcel);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
