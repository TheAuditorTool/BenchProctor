// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller("platform-api")
export class VerifyRecord {
  @RequestMapping({ path: "verifyRecord", method: RequestMethod.POST })
  async verifyRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const subject = _requestDoc.value;
    const persona = (await Promise.all(String(subject).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
    const handshake = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    http.get(handshake);
    return { created: true };
  }
}
