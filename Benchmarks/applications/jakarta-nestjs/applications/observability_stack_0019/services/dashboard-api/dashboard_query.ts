// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("dashboard-api")
export class QueryDashboard {
  @Post("queryDashboard")
  async queryDashboard(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.telemetry_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const excerpt = _requestDoc.value;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + excerpt);
    return { created: true };
  }
}
