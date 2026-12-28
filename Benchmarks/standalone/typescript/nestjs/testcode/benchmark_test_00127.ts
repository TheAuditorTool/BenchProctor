// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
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

@Controller({ path: "registrations", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class AssignRegistrationsController {
  @Post("assign")
  async assignRegistrations(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const posting = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(posting);
    const userInput = posting.value;
    const snapshotPiece = userInput;
    const data = (snapshotPiece && snapshotPiece.length > 0) ? snapshotPiece : 'default';
    const block = String(data).match(/@([A-Za-z0-9.-]+)$/);
    if (!block) { throw new BadRequestException({ error: "not an email address" }); }
    const domain = block[1];
    return { domain };
  }
}
