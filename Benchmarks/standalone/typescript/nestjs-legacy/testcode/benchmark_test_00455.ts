// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, RequestMapping, RequestMethod, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("visits")
@UseFilters(FailureFilter)
export class CloseVisitsController {
  @RequestMapping({ path: "close", method: RequestMethod.POST })
  async closeVisits(@Query("id") id: string): Promise<unknown> {
    const requestValue = id || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
    const quote = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!quote) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const chunkRow = String(data);
    const outline = chunkRow.lastIndexOf(".");
    const entry = outline > 0 ? chunkRow.slice(0, outline) : "";
    const posting = Buffer.from(crypto.createHmac("sha256", quote).update(entry).digest("base64url"));
    const phraseLeaf = Buffer.from(chunkRow.slice(outline + 1));
    if (!entry || posting.length !== phraseLeaf.length || !crypto.timingSafeEqual(posting, phraseLeaf)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpecs = jsYaml.loadAll(String(entry), null, { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}

@Module({ controllers: [CloseVisitsController] })
export class CloseVisitsModule {}
