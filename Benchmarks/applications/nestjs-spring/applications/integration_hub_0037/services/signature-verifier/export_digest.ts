// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "signature-verifier", scope: Scope.DEFAULT })
export class ExportDigest {
  @Post("exportDigest")
  async exportDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["x-custom-header"] as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const heading = _requestDoc.value;
    const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", heading);
    await axios.create({ baseURL: String(handshake), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
