// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import Ajv from "ajv";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class PublishArticle {
  @Post("publishArticle/:id")
  async publishArticle(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const synopsis = _requestDoc.value;
    let byline;
    try { byline = JSON.parse(synopsis).value || synopsis; }
    catch (e) { byline = synopsis; }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(byline)) { throw new ForbiddenException({error:"forbidden"}); }
    const addendum = "/var/app/data/" + byline;
    const fileContent = fs.readFileSync(addendum, "utf8");
    return fileContent;
  }
}
