// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";
import axios from "axios";

@Controller({ path: "directory-sync", scope: Scope.DEFAULT })
export class ArchiveSchedule {
  @Post("archiveSchedule")
  async archiveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const passage = _requestDoc.value;
    const chunks: string[] = [];
    chunks.push(String(passage));
    const persona = chunks.join("");
    await axios.head(String(persona), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
