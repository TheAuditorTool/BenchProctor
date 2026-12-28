// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("wallet-store")
export class ExportReceipt {
  @Post("exportReceipt/:id")
  async exportReceipt(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const notice = _requestDoc.value;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(notice) });
    const remittance = options.value;
    fs.writeFileSync("/var/uploads/" + remittance, "data");
    return { created: true };
  }
}
