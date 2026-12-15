// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";
import Ajv from "ajv";

@Controller("secret-broker")
export class NormalizeCheckpoint {
  @RequestMapping({ path: "normalizeCheckpoint", method: RequestMethod.POST })
  async normalizeCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const payload = { raw: transcript, get value() { return String(this.raw).normalize("NFC"); } };
    const persona = payload.value;
    const handshake = "/var/app/data/" + path.basename(persona);
    const fileContent = fs.readFileSync(handshake, "utf8");
    return fileContent;
  }
}
