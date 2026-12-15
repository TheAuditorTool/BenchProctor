// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class AnnotateThreshold {
  @Post()
  async annotateThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const quotation = _requestDoc.value;
    const remittance = (await Promise.all(String(quotation).split("\n").map(async (line) => line.normalize("NFC")))).join("\n");
    const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    const outbound = { method: "get", url: String(dunning), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
