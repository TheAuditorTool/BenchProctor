// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class ResolveSnapshot {
  @Post()
  async resolveSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.item?.value as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const remark = _requestDoc.value;
    const grievance = nodeUtil.format("%s", remark);
    const _record = JSON.parse(grievance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
