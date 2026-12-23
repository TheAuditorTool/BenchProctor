// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";
import axios from "axios";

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
export class CloseDepartmentsController {
  @Post()
  async closeDepartments(@Headers("x-custom-header") hdr: string, @Query("feed") feedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const piece = String(feedQuery ?? "status");
    const fieldEntry = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const panel = fieldEntry.get(String(piece));
    if (panel === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Feed", panel);
    const slot = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = slot;
    await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}

@Module({ controllers: [CloseDepartmentsController] })
export class CloseDepartmentsModule {}
