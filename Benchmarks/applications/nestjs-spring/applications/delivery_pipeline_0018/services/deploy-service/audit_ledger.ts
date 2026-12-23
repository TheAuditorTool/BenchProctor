// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("deploy-service")
export class AuditLedger {
  @Post("auditLedger")
  async auditLedger(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _input = String(headline);
    let tagline;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': tagline = _input.normalize('NFC'); break;
      default: tagline = _input; break;
    }
    const reportSpec = jsYaml.load(String(tagline), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
