// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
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

@Controller("donations")
@UseFilters(FailureFilter)
export class ListDonationsController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listDonations(@Headers("x-custom-header") hdr: string, @Query("board") boardQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const paragraph = String(boardQuery ?? "status");
    const portionStack = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const topic = portionStack.get(String(paragraph));
    if (topic === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    res.set("X-Board", topic);
    const data = String(userInput).split(/[ \t]+/).join(" ");
    const text = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
    await axios.create({ baseURL: String(text), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}

@Module({ controllers: [ListDonationsController] })
export class ListDonationsModule {}
