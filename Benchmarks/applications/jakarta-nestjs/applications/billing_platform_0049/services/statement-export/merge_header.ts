// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import Ajv from "ajv";

@Controller()
export class MergeHeader {
  @Post()
  async mergeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const citation = _requestDoc.value;
    const dunning = await Promise.all(String(citation).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
    const remittance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dunning));
    http.get(remittance);
    return { created: true };
  }
}
