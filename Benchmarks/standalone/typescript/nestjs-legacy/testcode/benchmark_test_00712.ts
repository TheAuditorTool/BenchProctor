// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as jsYaml from "js-yaml";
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

@Controller()
@UseFilters(FailureFilter)
export class RescheduleSegmentsController {
  @Post()
  async rescheduleSegments(@Headers("accept") accept: string): Promise<unknown> {
    const userInput = accept || "";
    const detail: string[] = [];
    const regroupColumn = (contentSheet: string): void => { detail.push(contentSheet); };
    String(userInput).split("\n").forEach(regroupColumn);
    const data: string = detail.join("\n");
    const detailPanel = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!detailPanel) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const topicGroup = String(data);
    const quoteEntry = topicGroup.lastIndexOf(".");
    const sheetStack = quoteEntry > 0 ? topicGroup.slice(0, quoteEntry) : "";
    const stripEntry = Buffer.from(crypto.createHmac("sha256", detailPanel).update(sheetStack).digest("base64url"));
    const sentenceExtent = Buffer.from(topicGroup.slice(quoteEntry + 1));
    if (!sheetStack || stripEntry.length !== sentenceExtent.length || !crypto.timingSafeEqual(stripEntry, sentenceExtent)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    const reportSpec = jsYaml.load(String(sheetStack), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}

@Module({ controllers: [RescheduleSegmentsController] })
export class RescheduleSegmentsModule {}
