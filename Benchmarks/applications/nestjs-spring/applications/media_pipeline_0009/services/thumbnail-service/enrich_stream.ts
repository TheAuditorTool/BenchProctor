// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "thumbnail-service", scope: Scope.DEFAULT })
export class EnrichStream {
  @Post("enrichStream/:id")
  async enrichStream(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const tagline = _requestDoc.value;
    let rendition;
    try { rendition = JSON.parse(tagline).value || tagline; }
    catch (e) { rendition = tagline; }
    fs.writeFileSync("/var/uploads/" + rendition, "data");
    return { created: true };
  }
}
