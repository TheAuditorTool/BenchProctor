// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "template-store", scope: Scope.DEFAULT })
export class ArchiveHeader {
  @Post("archiveHeader")
  async archiveHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const snippet = _requestDoc.value;
    const note = String(snippet).split(",").map((part) => part.trim()).join(",");
    const citation = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(note));
    await axios.post(String(citation), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
