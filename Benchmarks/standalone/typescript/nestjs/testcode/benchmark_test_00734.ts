// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("partners")
@UseFilters(FailureFilter)
export class PausePartnersController {
  @Post("pause")
  async pausePartners(@Headers("x-forwarded-for") xff: string): Promise<unknown> {
    const requestValue = xff || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const note: string[] = [];
    const adaptExtent = (quoteUnit: string): void => { note.push(quoteUnit); };
    String(userInput).split("\n").forEach(adaptExtent);
    const data: string = note.join("\n");
    const field = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!field) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const elementRecord = String(data);
    const quoteItem = elementRecord.lastIndexOf(".");
    const cellLine = quoteItem > 0 ? elementRecord.slice(0, quoteItem) : "";
    const subjectRow = Buffer.from(crypto.createHmac("sha256", field).update(cellLine).digest("base64url"));
    const elementPart = Buffer.from(elementRecord.slice(quoteItem + 1));
    if (!cellLine || subjectRow.length !== elementPart.length || !crypto.timingSafeEqual(subjectRow, elementPart)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(cellLine);
    return { created: true };
  }
}
