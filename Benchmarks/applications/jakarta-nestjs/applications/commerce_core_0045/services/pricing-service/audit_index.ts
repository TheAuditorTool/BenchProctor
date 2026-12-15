// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("pricing-service")
export class AuditIndex {
  @RequestMapping({ path: "auditIndex", method: RequestMethod.POST })
  async auditIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(heading).split("\n").forEach(collect);
    const backorder: string = lines.join("\n");
    const fileContent = fs.readFileSync("/var/app/data/" + backorder, "utf8");
    return fileContent;
  }
}
