// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller()
export class CompactDigest {
  @Post()
  async compactDigest(@Req() req: Request): Promise<unknown> {
    const remark = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    let grievance;
    try { grievance = JSON.parse(remark).value || ""; }
    catch (e) { grievance = String(remark); }
    const verdict = isoDompurify.sanitize(String(marked.parse(String(grievance))));
    return new StreamableFile(Buffer.from("<section>" + verdict + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
