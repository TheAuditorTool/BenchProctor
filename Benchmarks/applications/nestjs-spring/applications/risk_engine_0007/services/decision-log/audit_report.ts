// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller()
export class AuditReport {
  @Post()
  async auditReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const headline = _requestDoc.value;
    const _raw = headline;
    const verdict = (_raw && _raw.length > 0) ? _raw : 'default';
    const _record = JSON.parse(verdict);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
