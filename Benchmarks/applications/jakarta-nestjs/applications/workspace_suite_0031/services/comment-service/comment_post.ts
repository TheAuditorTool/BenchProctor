// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller()
export class PostComment {
  @Post()
  async postComment(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const quotation = _requestDoc.value;
    const snippet = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(quotation));
    await axios.post(String(snippet), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
