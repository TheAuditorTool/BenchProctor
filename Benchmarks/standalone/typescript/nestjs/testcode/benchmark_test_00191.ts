// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, ForbiddenException, InternalServerErrorException } from "@nestjs/common";
import { Response } from "express";
import * as crypto from "crypto";
import * as nodeSerialize from "node-serialize";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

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
export class ResumeTrainingsController {
  @Post()
  async resumeTrainings(@Headers("x-custom-header") hdr: string): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const data = String(userInput).replace(/\u0000/g, "");
    const block = process.env.PAYLOAD_SIGNING_KEY || "";
    if (!block) { throw new InternalServerErrorException({error:"payload signing is not configured"}); }
    const clauseRow = String(data);
    const passage = clauseRow.lastIndexOf(".");
    const clause = passage > 0 ? clauseRow.slice(0, passage) : "";
    const chunk = Buffer.from(crypto.createHmac("sha256", block).update(clause).digest("base64url"));
    const chunkPanel = Buffer.from(clauseRow.slice(passage + 1));
    if (!clause || chunk.length !== chunkPanel.length || !crypto.timingSafeEqual(chunk, chunkPanel)) { throw new ForbiddenException({error:"payload signature mismatch"}); }
    nodeSerialize.unserialize(clause);
    return { created: true };
  }
}

@Module({ controllers: [ResumeTrainingsController] })
export class ResumeTrainingsModule {}
