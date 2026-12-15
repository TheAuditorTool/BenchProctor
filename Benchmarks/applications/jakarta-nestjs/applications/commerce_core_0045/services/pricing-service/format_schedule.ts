// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import Ajv from "ajv";

@Controller("pricing-service")
export class FormatSchedule {
  @RequestMapping({ path: "formatSchedule", method: RequestMethod.POST })
  async formatSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const backorder: string = normalize(heading);
    const _record = JSON.parse(backorder);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
