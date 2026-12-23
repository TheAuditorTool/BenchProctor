// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller("fx-service")
export class LoadRoster {
  @Post("loadRoster")
  async loadRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const payload = { raw: transcript, get value() { return String(this.raw).normalize("NFC"); } };
    const ledger = payload.value;
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + ledger);
    return { created: true };
  }
}
